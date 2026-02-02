import { NextResponse } from "next/server";

export async function PATCH(req: Request) {
   try {
      const params = req.url
      const body = await req.json();

      console.info({
         params,
         body
      })

      // const findRegisterById = database.find(item => item.id === id)

      // if(!findRegisterById){
      //    return NextResponse.json({ status: 400 });
      // }

      return NextResponse.json({}, { status: 201 });
   } catch (error) {
      return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
   }
}