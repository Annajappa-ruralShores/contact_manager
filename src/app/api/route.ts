import { NextResponse } from 'next/server'


export const GET = () => {
    return NextResponse.json({
        message: "This the my first Route in Next.js",
        status: 200
    })
}