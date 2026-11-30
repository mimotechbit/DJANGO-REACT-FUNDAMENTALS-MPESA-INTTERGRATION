import './contact.css';


function Contact(){
    return(
        <div>
            <h1 id='cont'>Contact us</h1>
            <p className='fw 50px'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti blanditiis, ut consequuntur, nihil consectetur libero provident maxime sapiente sequi labore atque, quidem a nostrum. Facere qui eligendi praesentium aperiam numquam!</p>

            <table className='table table-bordered'>
                <tr className='table-danger'>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Accomodation</th>
                    <th>Payment</th>
                </tr>

                <tr>
                    <td>dayto kamau</td>
                    <td>kamua34@gmail.com</td>
                    <td>0745865703</td>
                    <td>Yes</td>
                    <td>Paid</td>
                </tr>

                 <tr>
                    <td>Daniel kamau</td>
                    <td>danielkamua34@gmail.com</td>
                    <td>0745647403</td>
                    <td>Yes</td>
                    <td>UpPaid</td>
                </tr>


                 <tr>
                    <td>Melvin kinyanjui</td>
                    <td>melvin34@gmail.com</td>
                    <td>0745897403</td>
                    <td>Yes</td>
                    <td> Partial Paid</td>
                </tr>

                 <tr>
                    <td>john kamau</td>
                    <td>kamuajohn34@gmail.com</td>
                    <td>0709497403</td>
                    <td>Yes</td>
                    <td>Pending</td>
                </tr>




            </table>

        </div>
    );




}

export default Contact;