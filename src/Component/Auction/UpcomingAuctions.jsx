import { useEffect, useState } from 'react';
import { getupcomingauction } from '../../Apis/apiHandlers';
import { Link } from "react-router-dom";

export default function UpcomingAuctions() {
  const [upcomingAuction, setUpcomingAuction] = useState(null);

  const futureAuctions = async () => {
    const token = localStorage.getItem("token")
    try {
      const response = await getupcomingauction(token);
      // console.log(response)
      // console.log("response",response.firstUpcomingAuction); 
      setUpcomingAuction(response.firstUpcomingAuction);
    } catch (err) {
      // console.log(err.message);
    }
  };

  useEffect(() => {
    futureAuctions();
  }, []);

  // Ensure that upcomingAuction is not null or undefined before rendering
  if (!upcomingAuction) {
    return (
      <div className="upcomingauctions-section">
        <div className="container">
          <div className="upcomingauctions-section-tittle">
            {/* <p className="text-center mb-0 mt-4"></p> */}
            <h2 className="text-center mt-5">Upcoming Auctions</h2>
          </div>
          <p className="text-center">No upcoming auctions found for this year</p>
          {/* <Link target='_blank' to={'https://www.invaluable.com/catalog/25LZ4H2RCZ?page=1&size=48'} className='text-dark'>
            <div className='w-100 text-center p-2 customAuctionLink mt-4'>
            16th March 2025
            </div>
          </Link> */}
          <div className="row conditions-section mt-5">
            <div className="col-lg-4 col-md-6 col-sm-12 mx-auto">
              <div className="conditions-btn text-center">
                <Link to="/contact">Sell through our Auction</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }


  return (
    <div className="upcomingauctions-section">
      <div className="container">
        <div className="upcomingauctions-section-tittle">
          {/* <p className="text-center mb-0"></p> */}
          <h2 className="text-center mt-5">Upcoming Auctions</h2>
        </div>
        <div className="row justify-content-center pt-3">
          <div className="col-lg-3 col-xl-3">
            <div className="auctio_card">
            {/* href={upcomingAuction.catalogueUrl} */}
              <a >
                <div>{upcomingAuction
                  ? new Date(upcomingAuction.date).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })
                  : null}
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

