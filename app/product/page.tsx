import Link from 'next/link';

export default function ProductsPage() {
    return (
        <div>
            <p>This is the Products page.</p>

            <ul>
                <li><Link href = "/product/1">Item 1</Link></li>
                <li><Link href = "/product/2">Item 2</Link></li>
                <li><Link href = "/product/3">Item 3</Link></li>
            </ul>
        </div>
    )
}