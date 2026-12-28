// 人工安排的对照样本。只写标准输出，便于对照原始 JSON。
const groups = ["目录站", "合作站"]
const examples = [[0, 24, 60], [0, 40, 50], [0, 16, 90], [1, 30, 50], [1, 25, 50]]
const rows = examples.map(([g,a,b],n)=>({id:'221-'+String.fromCharCode(65+n),group:groups[g],a,b}))
console.log(JSON.stringify(rows,null,2))
