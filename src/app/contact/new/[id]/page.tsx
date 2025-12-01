'use client'
import { useParams } from 'next/navigation'

const DynamicPage = () => {
    const { id } = useParams()
    return (
        <div>DynamicPage {id}</div>
    )
}

export default DynamicPage