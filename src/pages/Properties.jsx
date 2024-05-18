import React from 'react';
import { useState } from 'react';
import "../App.css";
import "../styles/Navbar.css";
import "../styles/Category.css";
import "../styles/Featured.css";

function Properties() {
    const [list, setList] = useState([
        {
            id: 0, 
            type: "Sale", 
            img: "https://images.unsplash.com/photo-1448630360428-65456885c650?q=80&w=2067&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            price: "QAR 360,000.00",
            title: "Peak Perfection",
            desc: "Doha",
            info: ["5 beds", "2 bathrooms", "110 m2"]
        },
        {
            id: 1, 
            type: "Rent", 
            img: "https://images.unsplash.com/photo-1543071293-d91175a68672?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            price: "QAR 20,000.00",
            title: "Classic Charm",
            desc: "Lusail",
            info: ["2 beds", "1 bathrooms", "75 m2"]
        },
        {
            id: 2, 
            type: "Sale", 
            img: "https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            price: "QAR 130,000.00",
            title: "Exotic Haven",
            desc: "Umm Salal Muhammed",
            info: ["3 beds", "1 bathrooms", "95 m2"]
        },
        {
            id: 3, 
            type: "Sale", 
            img: "https://images.unsplash.com/photo-1515263487990-61b07816b324?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            price: "QAR 210,000.00",
            title: "Slope-side Luxury",
            desc: "Al Khor",
            info: ["3 beds", "1 bathrooms", "75 m2"]
        },
        {
            id: 4, 
            type: "Rent", 
            img: "https://images.unsplash.com/photo-1469964062538-06fad433a132?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            price: "QAR 5,000.00",
            title: "Tranquil Waters",
            desc: "Al Wakrah",
            info: ["1 beds", "1 bathrooms", "50 m2"]
        },
        {
            id: 5, 
            type: "Sale", 
            img: "https://images.unsplash.com/photo-1451976426598-a7593bd6d0b2?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            price: "QAR 100,000.00",
            title: "Urban Chic",
            desc: "Mesaieed",
            info: ["2 beds", "2 bathrooms", "105 m2"]
        }
    ])

  return (
    <div className='Page'>
        <center><p className="block-head">Check properties to rent/sale</p></center>
        <center><p className="block-desc">Lorem ipsum dolor sit amet consectetur adipiscing elit feugiat purus suscipit turpis sed vitae.</p></center>
        <div className="auto">
            <div className="objects property">
                <form>
                    <h2>Filter property</h2>
                    <input type="text" placeholder='Location' />
                    <input type="text" placeholder='Type' />
                    <input type="text" placeholder='Transaction' />
                    <input type="text" placeholder='Facility' />
                    <button type="reset">Reset</button>
                </form>
                {list.map((house) => (
                    <a href="#" key={house.id}>
                        <div className="house">
                            <div className="house-img">
                                <img src={house.img} alt="house" />
                                <p className={`type hus ${house.type === 'Rent' ? 'rent' : ''}`}>{house.type}</p>
                            </div>
                            <div className="grid-text hus">
                                <div className="price-flex">
                                    <p className="price">{house.price}</p>
                                </div>
                                <p className="title">{house.title}</p>
                                <p className="grid-desc">{house.desc}</p>
                                <div className="info hus">
                                    {house.info.map((infoItem, index) => (
                                        <p key={index}>{infoItem}</p>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </a>
                ))}
            </div>
        </div>
    </div>
  )
}

export default Properties