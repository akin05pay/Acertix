import {profiles} from '../accents.js'

// Apenas os metadados de borda da Vercel. A sugestão nunca concede acesso.
export default function region(req,res){
 res.setHeader('Cache-Control','private, no-store')
 if(req.method!=='GET')return res.status(405).end()
 const uf=req.headers['x-vercel-ip-country-region']
 const br=req.headers['x-vercel-ip-country']==='BR'
 return res.status(200).json({region:br&&profiles.some(([code])=>code===uf)?uf:null})
}
