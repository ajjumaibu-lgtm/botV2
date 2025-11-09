export default async function handler(req,res){
  if(req.method!=='POST')return res.status(405).json({message:'Method not allowed'});
  try{
    const {command}=req.body;
    if(!command)return res.status(400).json({message:'Command is required'});
    return res.status(200).json({success:true,message:`Command ${command} processed successfully`});
  }catch(error){
    console.error('API Error:',error);
    return res.status(500).json({message:'Internal server error'});
  }
}