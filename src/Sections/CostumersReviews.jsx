import ReviewsCard from "../components/ReviewsCard"
import { reviews } from "../constants"


const CostumersReviews = () => {
  return (
    <section className="max-container ">
       <h3 className="font-palanquin text-center text-4xl font-bold
       ">What Our <span className="text-red-500">Costumers</span> Say?</h3>
        <p className="font-montserrat text-slate-gray text-lg leading-7
        m-auto mt-4 max-w-lg text-center ">Hear are genuine stories fromour sartisfied costumers about their exceptional experience with us 
        </p>
        <div className="mt-24 flex flex-1 justify-evenly
          item-center max-lg:flex-col gap-14    ">
            {reviews.map((review)=>{
                 return <ReviewsCard key={review.customerName}
                  imgURL={review.imgURL}
                  customerName={review.customerName}
                  rating={review.rating}
                  feedback={review.feedback}
                 />
            })}
        </div>
    </section>
  )
}

export default CostumersReviews
