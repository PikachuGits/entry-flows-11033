import {readFileSync,existsSync} from 'node:fs'
import {join} from 'node:path'
import {createHash} from 'node:crypto'
import {spawnSync} from 'node:child_process'
import {root,get} from './rubric/matrix.mjs'
import {audit} from './rubric/audit.mjs'
import {compile} from './reference/build.mjs'
import assert from 'node:assert/strict'
const text=file=>readFileSync(join(root,file),'utf8')
function command(args,code=0){
 const p=spawnSync(process.execPath,args,{encoding:'utf8',cwd:root,timeout:120000})
 if(p.error)throw p.error
 assert.equal(p.status,code,p.stderr||p.stdout)
 return p.stdout+p.stderr
}
function verify(){
 assert(process.versions.node.split('.')[0]>=22,'需要 Node.js 22 或更高版本')
 const files=get(join(root,'rubric/inventory.json'))
 for(const file of files){
  const path=join(root,file.path)
  assert(existsSync(path),'缺少材料 '+file.path)
  assert.equal(createHash('sha256').update(readFileSync(path)).digest('hex'),file.sha256,'摘要不符 '+file.path)
 }
 console.log('核对 '+files.length+' 个文件的来源与 SHA-256')
 assert.equal(command(['inputs/generate.mjs']),text('inputs/rows.json'),'输入与生成器不符')
 assert.equal(compile(get(join(root,'inputs/rows.json'))),text('dist/index.html'),'请重建')
 const results=command(['--test','rubric/rules.test.mjs'])
 assert.match(results,/pass 10/)
 console.log('手算、构建、漏行、格式和边界等 10 项测试通过')
 audit(join(root,'rubric/evidence'))
 assert.match(command(['rubric/audit.mjs','--fault'],1),/导出编号错配/)
 console.log('检测到上一组的旧导出，正确退出 1')
 if(process.argv.includes('--replay'))console.log(command(['rubric/replay.mjs']))
 else console.log('离线记录复核完成。本次不启动浏览器。')
}
try{verify()}catch(err){console.error(err.message);process.exitCode=1}
