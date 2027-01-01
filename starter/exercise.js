/* 实现接口必须遵循 docs/BRIEF.md。返回新状态，遇阻保留原状态。 */
;(function(scope){
'use strict'
const data=typeof module==='object'?require('./coast'):scope.Coast
function step(st,a){
  // R02–R05、R08。调试画布本身不改动 st。
  return [st,'todo']
}
function route(st,x,y){
  // R02、R06。返回由 L R U D 构成的可走序列，目标无效时返回 null。
  return null
}
function journal(st,i){
  // R04。没有记录的页面返回 null。
  return null
}
function serialize(trip){
  // R07。规划一条可校验、可恢复的本地航程。
  return ''
}
function restore(raw){return null}
const exercise={...data,step,route,journal,serialize,restore}
if(typeof module==='object')module.exports=exercise;else scope.Exercise=exercise
})(globalThis)
