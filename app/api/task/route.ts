import { TaskModel } from "@/app/task-model";
import { NextResponse } from "next/server";

export const database: TaskModel[] = []

export async function GET() {
   try {
      return NextResponse.json(database);
   } catch (error) {
      return NextResponse.json({ error: 'Failed to fetch tasks' }, { status: 500 });
   }
}

export async function POST(req: Request) {
   try {
      const body = await req.json();

      const register = {
         id: Date.now(),
         name: body.name
      }

      database.push(register)

      return NextResponse.json(register, { status: 201 });
   } catch (error) {
      return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
   }
}


