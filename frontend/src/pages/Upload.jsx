function Upload(){

    const handleSubmit = async (e) => {

    e.preventDefault();

    console.log("submit fired");

    const formData = new FormData(e.target);

    const response = await fetch('http://127.0.0.1:8000/upload/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(formData))
    });

    const result = await response.json();

    alert(result.message);
    e.target.reset();

    };




    return(

        <div>

            <h2>upload products</h2>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Provident molestias nihil nesciunt cum quos excepturi asperiores ut debitis ad sit doloribus, accusantium temporibus esse. Assumenda quo distinctio soluta culpa ex.</p>

            <form action="" onSubmit={handleSubmit} >
                <div className="mb-3">
                    <label htmlFor="name" className="form-label">Product Name</label>
                    <input type="text" name="name" id="name" placeholder="Enter name" className="form-control" required />
                </div>

                 <div className="mb-3">
                    <label htmlFor="quantity" className="form-label">Quantity</label>
                    <input type="number" name="quantity" id="quantity" placeholder="Enter quantity eg 54" className="form-control" required />
                </div>

                 <div className="mb-3">
                    <label htmlFor="price" className="form-label">Price</label>
                    <input type="number" name="price" id="price" placeholder="Eg Sh.500" className="form-control" required />

                </div>

                 <div className="mb-3">
                    <label htmlFor="description" className="form-label">Product Description</label>
                    <textarea name="description" id="description" className="form-control" cla cols={30} rows={30} ></textarea>
                </div>

                <button type="submit" className="btn btn-danger">Upload Product</button>



            </form>




        </div>






    );










}
export default Upload;