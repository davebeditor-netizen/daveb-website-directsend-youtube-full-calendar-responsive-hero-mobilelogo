import { Resend } from 'resend';

export default async function handler(req,res){
  if(req.method!=='POST'){return res.status(405).json({ok:false,error:'Method not allowed'})}
  try{
    const { name,email,message } = req.body || {};
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: process.env.EMAIL_FROM || 'DJ Dave B Website <notifications@resend.dev>',
      to: 'davebthedj@gmail.com',
      subject: `New inquiry from ${name||'Website'}`,
      html: `<p><strong>Name:</strong>${name}</p><p><strong>Email:</strong>${email}</p><p><strong>Message:</strong>${message}</p>`
    });
    res.status(200).json({ok:true})
  }catch(err){res.status(500).json({ok:false,error:err.message})}
}