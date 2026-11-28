import { course } from "./courses.js";

const header = document.querySelector("[data-study-header]");
const returnLink = header.querySelector("[data-exercise-return]");
const exerciseHelpLinks = new WeakMap();
const lessonPaths = course.lessons.filter((lesson) => lesson.path)
  .map((lesson) => new URL(lesson.path, import.meta.url).pathname);

function currentState() {
  return history.state ?? {};
}

function updateState(fields, url = location.href) {
  history.replaceState({ ...currentState(), ...fields }, "", url);
}

function getTarget(url = location) {
  if (!url.hash) return null;
  try {
    return document.getElementById(decodeURIComponent(url.hash.slice(1)));
  } catch {
    return null;
  }
}

function showReturn(href) {
  returnLink.hidden = !href;
  if (href) returnLink.href = href;
  else returnLink.removeAttribute("href");
}

function activateHeader() {
  const measure = () => {
    document.documentElement.style.setProperty("--study-header-height", `${header.offsetHeight}px`);
  };
  header.classList.add("study-header");
  measure();
  new ResizeObserver(measure).observe(header);
  return measure;
}

function revealRule(target) {
  const heading = target.querySelector("h2, h3") ?? target;
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
  target.scrollIntoView({ block: "start" });
}

function exerciseURL(path, id) {
  const url = new URL(path, location.href);
  url.hash = id;
  url.searchParams.set("resumeExercise", id);
  return url;
}

export function createExerciseHelp(rule, getExerciseId) {
  const wrapper = document.createElement("div");
  const link = document.createElement("a");
  wrapper.className = "exercise-help";
  link.href = rule.href;
  link.textContent = rule.label;
  wrapper.append(link);
  exerciseHelpLinks.set(link, getExerciseId);
  return wrapper;
}

function incomingExercise(url) {
  const origin = url.searchParams.get("exerciseReturn");
  if (!origin) return;
  const separator = origin.lastIndexOf("#");
  if (separator === -1) return;
  const path = origin.slice(0, separator);
  const id = origin.slice(separator + 1);
  const target = getTarget(url);
  if (!target || !/^[\w-]+$/.test(id) ||
      !lessonPaths.some((lessonPath) => path === lessonPath || path === `${lessonPath}index.html`)) return;
  return { target, href: exerciseURL(path, id) };
}

export function initReferenceNavigation() {
  const incoming = incomingExercise(new URL(location.href));
  if (!incoming) return;
  showReturn(incoming.href);
  activateHeader();
  requestAnimationFrame(() => revealRule(incoming.target));
}

export function initLessonNavigation({ focusExercise, refreshAttempt }) {
  const measure = activateHeader();
  const tables = [...document.querySelectorAll(".table-wrap")];
  const initialURL = new URL(location.href);
  const resumedExercise = initialURL.searchParams.get("resumeExercise");
  if (resumedExercise) {
    initialURL.searchParams.delete("resumeExercise");
    updateState({}, initialURL);
  }

  function savePosition(focusId = currentState().studyPosition?.focusId) {
    updateState({
      studyPosition: {
        x: scrollX, y: scrollY, focusId,
        tables: tables.map((table) => table.scrollLeft),
      },
    });
  }

  function restore({ useHash = false, resumeId } = {}) {
    const position = currentState().studyPosition;
    const returnId = currentState().studyReturn;
    const target = getTarget();
    const incoming = incomingExercise(new URL(location.href));
    showReturn(returnId ? exerciseURL(location.pathname, returnId) : incoming?.href);
    measure();

    if (resumeId && focusExercise(resumeId, true)) return;
    if ((returnId || incoming) && target && !position) {
      revealRule(target);
      return;
    }
    if (position) {
      tables.forEach((table, index) => { table.scrollLeft = position.tables[index] ?? 0; });
      window.scrollTo(position.x, position.y);
      if (position.focusId) focusExercise(position.focusId, false);
    } else if (useHash && target) {
      target.scrollIntoView({ block: "start" });
    }
  }

  let pendingRestore;
  let refreshPending = false;
  let resumeId = resumedExercise;
  function scheduleRestore(options) {
    cancelAnimationFrame(pendingRestore);
    pendingRestore = requestAnimationFrame(() => {
      if (refreshPending) {
        refreshAttempt();
        refreshPending = false;
      }
      restore({ ...options, resumeId });
      resumeId = null;
    });
  }

  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest("a");
    if (!link) return;
    if (link === returnLink && currentState().studyReturn) {
      event.preventDefault();
      savePosition();
      history.back();
      return;
    }

    const getExerciseId = exerciseHelpLinks.get(link);
    if (!getExerciseId) {
      if (link.closest("[data-study-header]")) savePosition(null);
      return;
    }

    const id = getExerciseId();
    const url = new URL(link.href);
    savePosition(id);
    event.preventDefault();
    if (url.pathname === location.pathname && url.search === location.search) {
      history.pushState({ studyReturn: id }, "", url);
      restore();
    } else {
      url.searchParams.set("exerciseReturn", `${location.pathname}#${id}`);
      location.assign(url);
    }
  });

  window.addEventListener("pagehide", () => savePosition());
  window.addEventListener("pageshow", () => {
    // Safari can restore its own form state after the pageshow event.
    refreshPending = true;
    scheduleRestore({ useHash: true });
  });
  window.addEventListener("popstate", () => scheduleRestore());
  // The exercise DOM and expanded sections are available before restoring an entry.
  scheduleRestore({ useHash: true });
}
