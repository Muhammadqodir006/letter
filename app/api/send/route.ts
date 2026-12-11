import {NextResponse} from "next/server";

const clean = (v: unknown, max = 100) => 
    typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(req: Request) {
    const token = process.env.BOT_TOKEN;
    const chatId = process.env.CHAT_ID;

    if (!token || !chatId) {
        return NextResponse.json({error: "Server error"}, { status: 500});
    }

    let body: Record<string, unknown>;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({error: "Bad request"}, {status: 400});
    }

    const day = clean(body.day);
    const time = clean(body.time, 20);
    const place = clean(body.place);
    const note = clean(body.note, 300);

    if (!day || !place) {
        return NextResponse.json({error: "Need day and place"}, {status: 400});
    }

    const text = 
    `💌 Result arrived!\n\n` + 
    `✅ Response : Yes\n` +
    `📅 Day: ${day}\n` +
    `🕐 Time: ${time || "-"}\n` +
    `📍 Place: ${place}\n` +
    `💬 Note: ${note || "-"}\n`;

    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            chat_id: chatId, text
        }),
    });

    if (!res.ok) {
        return NextResponse.json({error: "Message not sent"}, {status: 502});
    }

    return NextResponse.json({ok: true});
}