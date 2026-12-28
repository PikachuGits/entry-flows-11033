import {test} from 'node:test'
import assert from 'node:assert/strict'
import {calc,validate,fmt} from '../reference/rules.mjs'
import {compile} from '../reference/build.mjs'
import {get,root} from './matrix.mjs'
import {join} from 'node:path'
const rows=get(join(root,'inputs/rows.json'))
const expected=get(join(root,'rubric/expected.json'))
const check=r=>fmt(calc(r))
test('三组汇总及原始精度',()=>{
 validate(rows)
 assert.deepEqual([rows,rows.slice(0,3),rows.slice(3)].map(check),expected.values.slice(0,3).map(String))
})
test('改值重建与恢复',()=>{
 const copy=structuredClone(rows)
 copy[1].a=41
 assert.notEqual(compile(copy),compile(rows))
 assert.equal(check(copy.slice(0,3)),String(expected.values[3]))
 assert.equal(check(copy.slice(3)),String(expected.values[2]))
 copy[1].a=rows[1].a
 assert.equal(compile(copy),compile(rows))
})
test('漏行对照',()=>assert.equal(check(rows.slice(0,3).filter((_,i)=>i!==2)),String(expected.values[4])))
test('空集',()=>assert.equal(check([]),'—'))
test('重排保持汇总',()=>assert.equal(check(rows),check(rows.slice().reverse())))
test('重复键',()=>assert.throws(()=>compile([...rows,rows[0]]),/第 6 行.*重复/))
test('字段类型与范围',()=>{
 for(const value of [null,'1',-1,NaN,1.2,100000])assert.throws(()=>compile([{...rows[0],a:value}]),/第 1 行/)
})
test('不受支持的组',()=>assert.throws(()=>compile([{...rows[0],group:'N/A'}]),/组别/))
test('边界规则',()=>{assert.throws(()=>compile([{...rows[0],b:1}]),/不得超过/)})
test('禁止无记录的输入或额外列',()=>{
 assert.throws(()=>compile([]),/非空/)
 assert.throws(()=>compile([{...rows[0],notes:'extra'}]),/四列/)
})
