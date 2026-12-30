// 여러 파일에 나뉜 데이터(대화, 컷신, 퀘스트)를 하나로 합침
// 같은 id가 두 파일에 있으면 한쪽이 조용히 덮어쓰지 않도록 바로 오류를 냄
export function mergeData(label, sources) {
  const merged = {};
  for (const source of sources) {
    for (const [id, value] of Object.entries(source ?? {})) {
      if (id in merged) throw new Error(`[${label}] id '${id}'가 두 파일에 중복되어 있습니다.`);
      merged[id] = value;
    }
  }
  return merged;
}