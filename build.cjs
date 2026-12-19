const fs=require('fs'),path=require('path')
const root=__dirname,build=require('esbuild')
const config={nodePaths:process.env.NODE_PATH?.split(path.delimiter),bundle:true,minify:true,platform:'browser',target:'es2020',loader:{'.hex':'text','.ino':'text'},legalComments:'none'}
async function main(){
 await build.build({...config,entryPoints:[path.join(root,'src/editor.js')],globalName:'CircuitEditor',outfile:path.join(root,'editor.js')})
 const worker=await build.build({...config,write:false,stdin:{contents:"import {soilMachine} from './engine.js';soilMachine()",resolveDir:path.join(root,'src')}})
 await build.build({...config,entryPoints:[path.join(root,'src/app.js')],outfile:path.join(root,'app.js'),plugins:[{name:'worker',setup(b){
 b.onResolve({filter:/worker\.bundle$/},()=>({path:'worker',namespace:'bundle'}))
 b.onLoad({filter:/.*/,namespace:'bundle'},()=>({contents:worker.outputFiles[0].text,loader:'text'}))
 }}]})
}
main()

