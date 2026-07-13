import Link from "next/link";

export default function Home(){
  return (
    <div>
      <h1>Welcome to the Home Page</h1>
    

      <ul>
        <li><Link href="/about">About</Link></li>
        <li><Link href="/contact">Contact</Link></li>
        <li><Link href="/product">Product</Link></li>
      </ul>
    </div>
  )
}