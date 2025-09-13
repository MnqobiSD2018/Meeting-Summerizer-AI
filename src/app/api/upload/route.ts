import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get("file") as File;

  if (!file) {
    return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
  }

  const backendUrl = "http://127.0.0.1:8000/transcribe"; // FastAPI endpoint
  const uploadForm = new FormData();
  uploadForm.append("file", file);

  const res = await fetch(backendUrl, {
    method: "POST",
    body: uploadForm,
  });

  const data = await res.json();
  return NextResponse.json(data);
}
