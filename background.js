async function clearTabGroups() {
  const tabs = await chrome.tabs.query({ windowType: "normal" });
  const grouped = tabs.filter((tab) => tab.groupId !== -1);
  if (grouped.length === 0) return;

  // 所有标签页都在组里时，先补一个空白页，免得浏览器窗口全被关掉。
  if (grouped.length === tabs.length) await chrome.tabs.create({});

  const ids = grouped.map((tab) => tab.id);
  // 先解散再关闭：直接关闭的话，Chrome 可能把组当作“已保存的标签组”留下来。
  await chrome.tabs.ungroup(ids);
  await chrome.tabs.remove(ids);
}

chrome.action.onClicked.addListener(clearTabGroups);
