import React, { useContext, useState } from 'react'
import { useParams } from 'react-router-dom'
import { HelloContext } from './App';
function Products() {
  const { cart, setCart } = useContext(HelloContext)
  const[search,setSearch]=useState('');
  const [products, setProducts] = useState([
    { id: 1, productName: "AC", price: 50000,p_img:"https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/Appliances-QC-PC-186x116--B08RDL6H79._SY116_CB667322346_.jpg" },
    { id: 2, productName: "Refrigerator", price: 70000,p_img:"https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/B08345R1ZW---372x232._SY232_CB667322346_.jpg" },
    { id: 3, productName: "Home Storage", price: 100000,p_img:"https://images-eu.ssl-images-amazon.com/images/G/31/IMG20/Home/2024/Gateway/BTFGW/PCQC/New/2x/372x232_Home_storage_1._SY232_CB555629502_.jpg" },
    { id: 4, productName: "Microwaves", price: 5000 ,p_img:"https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/B07G5J5FYP._SY232_CB667322346_.jpg"},
    { id: 5, productName: "Washing Machine", price: 40000,p_img:"https://images-eu.ssl-images-amazon.com/images/G/31/IMG15/Irfan/GATEWAY/MSO/Appliances-QC-PC-186x116--B08CPQVLZT._SY232_CB667322346_.jpg" },
  ])
  function addToCart(produce){
    setCart(previous=>[...previous,produce])
  }
  const filteredProducts=products.filter(
    (item)=>item.productName.toLowerCase().includes(search.toLowerCase())
  )
  return (
    <>
      <h1>Products </h1>
      <input
      type="text"
      placeholder='Enter to Search the products' 
      value={search}
      onChange={(e)=>setSearch(e.target.value)}
      />
      {
        filteredProducts.length===0?
        (<p>Product Unavailable</p>):(
          <h1>Branded Products</h1>
        )
      }

      {products.length === 0 ? (<p>No Products Available</p>) : (
        <>
        <div id="products">
          {
          filteredProducts.map((v)=>(
            <div key={v.id}>
              <li>{v.productName}</li>
              <li>{v.price}₹</li>
              <img src={v.p_img} width="80%"/>
              <button onClick={()=>addToCart(v)}>Add To Cart</button>
            </div>
          ))
        }
        </div>
        {
          cart.length===0?(<p>No items Available in Cart</p>):(
          <>
          <h1>CART iTEMS</h1>
          {
            cart.map((v)=>(
              <div key={v.id}>
                   <h1>{v.productName}</h1>
              </div>
            ))
          }
          </>)
        }
        </>
      )}
    </>
  )
}

export default Products