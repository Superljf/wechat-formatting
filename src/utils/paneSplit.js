const PANE_SIZE_KEY = "pane-sizes";

export const DEFAULT_PANE_SIZES = {
  edit: 50,
  preview: 50,
};

export const loadPaneSizes = () => {
  try {
    const raw = JSON.parse(window.localStorage.getItem(PANE_SIZE_KEY));
    if (raw && raw.edit > 0 && raw.preview > 0) {
      return {
        edit: raw.edit,
        preview: raw.preview,
      };
    }
  } catch (e) {
    console.log(e);
  }
  return {...DEFAULT_PANE_SIZES};
};

export const savePaneSizes = (sizes) => {
  window.localStorage.setItem(PANE_SIZE_KEY, JSON.stringify(sizes));
};

export const getVisiblePaneKeys = ({isEditAreaOpen, isPreviewAreaOpen}) => {
  const keys = [];
  if (isEditAreaOpen) {
    keys.push("edit");
  }
  if (isPreviewAreaOpen) {
    keys.push("preview");
  }
  return keys;
};

export const normalizePaneSizes = (sizes, visibleKeys) => {
  if (!visibleKeys.length) {
    return {};
  }
  const total = visibleKeys.reduce((sum, key) => sum + (sizes[key] || 0), 0);
  const next = {};
  visibleKeys.forEach((key) => {
    next[key] = total > 0 ? ((sizes[key] || 0) / total) * 100 : 100 / visibleKeys.length;
  });
  return next;
};

export const equalPaneSizes = (sizes, visibleKeys) => {
  const next = {...sizes};
  if (!visibleKeys.length) {
    return next;
  }
  const even = 100 / visibleKeys.length;
  visibleKeys.forEach((key) => {
    next[key] = even;
  });
  return next;
};

export const resizePanePair = (sizes, leftKey, rightKey, deltaPercent, minPercent) => {
  const pairTotal = sizes[leftKey] + sizes[rightKey];
  let left = sizes[leftKey] + deltaPercent;
  let right = pairTotal - left;
  if (left < minPercent) {
    left = minPercent;
    right = pairTotal - minPercent;
  }
  if (right < minPercent) {
    right = minPercent;
    left = pairTotal - minPercent;
  }
  return {
    ...sizes,
    [leftKey]: left,
    [rightKey]: right,
  };
};
