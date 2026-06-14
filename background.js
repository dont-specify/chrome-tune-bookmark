chrome.action.onClicked.addListener(async (tab) => {
  try {
    const today = new Date();
    const yyyy = String(today.getFullYear());
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    const yyyymmdd = yyyy + mm + dd;

    // find Other Bookmarks node (id: "2")
    const tree = await chrome.bookmarks.getTree();
    const otherBookmarks = tree[0].children.find(node => node.id === '2');
    if (!otherBookmarks) {
      setBadge('ERR', '#FF0000');
      return;
    }

    // ensure DayNday > YYYY > MM > YYYYMMDD folder hierarchy
    const dayndayFolder = await findOrCreateFolder(otherBookmarks.id, 'DayNday');
    const yearFolder = await findOrCreateFolder(dayndayFolder.id, yyyy);
    const monthFolder = await findOrCreateFolder(yearFolder.id, mm);
    const dayFolder = await findOrCreateFolder(monthFolder.id, yyyymmdd);

    // create bookmark
    await chrome.bookmarks.create({
      parentId: dayFolder.id,
      title: tab.title,
      url: tab.url
    });

    setBadge('OK', '#4CAF50');
  } catch (e) {
    console.error('DayNday Bookmark error:', e);
    setBadge('ERR', '#FF0000');
  }
});

async function findOrCreateFolder(parentId, name) {
  const children = await chrome.bookmarks.getChildren(parentId);
  const existing = children.find(child => child.title === name && !child.url);
  if (existing) return existing;
  return chrome.bookmarks.create({ parentId, title: name });
}

function setBadge(text, color) {
  chrome.action.setBadgeText({ text });
  chrome.action.setBadgeBackgroundColor({ color });
  setTimeout(() => chrome.action.setBadgeText({ text: '' }), 2000);
}
