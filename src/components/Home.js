const Home = () => {

    const handleForm = (e) => {
        e.preventDefault()
        alert("helow jaja of opobo")

    }

    return (
        <section className="max-w-lg mx-auto py-16 text-neutral-700 space-y-2">
            <h1 className="text-center bg-green-700 p-6 font-bold text-white text-lg">SALES RECORD</h1>
            <form onSubmit={handleForm} className="shadow-lg p-8 space-y-6">
            
            <div className="flex flex-col space-y-2">
            <label className="font-bold">Date:</label>
            <input className="border-[1px] border-neutral-300 p-2" type="date" name="date" />
            <label className="font-bold">Product Name:</label>
            <input placeholder="Product Name" className="border-[1px] border-neutral-300 p-2" type="text" name="product" />
            <label className="font-bold">Quantity:</label>
            <input placeholder="Quantity" className="border-[1px] border-neutral-300 p-2" type="number" name="quantity" />
            <label className="font-bold">Product Price:</label>
            <input placeholder="Product Price" className="border-[1px] border-neutral-300 p-2" type="number" name="price" />
            <label className="font-bold">Customer Name:</label>
            <input placeholder="Customer Name" className="border-[1px] border-neutral-300 p-2" type="text" name="customer" />
                   
            </div>
            <button className="bg-green-700 hover:bg-green-800 p-2 px-8 rounded-sm transition-all font-bold text-white duration-300 w-">Submit</button>
            </form>
        </section>
    )
}

export default Home;