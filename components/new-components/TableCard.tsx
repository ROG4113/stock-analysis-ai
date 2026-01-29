'use client'

export default function Card({ children, style = '' }: { children: React.ReactNode; style?: string }) {
    return <div className={`container py-6 border rounded-xl bg-white shadow-md ${style}`}>
        {children}
    </div>
}