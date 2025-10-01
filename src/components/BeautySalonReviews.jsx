import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, User, Calendar, ThumbsUp } from 'lucide-react';

const BeautySalonReviews = () => {
  const [currentReview, setCurrentReview] = useState(0);

  const reviews = [
    {
      id: 1,
      name: "Priya Sharma",
      rating: 5,
      date: "2024-09-10",
      service: "Bridal Makeup",
      review: "Amazing service! The makeup artist was so professional and made me look absolutely stunning on my wedding day. The products used were high quality and long-lasting. Highly recommended!",
      avatar: "PS",
      helpful: 24,
      verified: true
    },
    {
      id: 2,
      name: "Anjali Gupta",
      rating: 4,
      date: "2024-09-08",
      service: "Hair Styling & Color",
      review: "Great experience overall! The hair stylist understood exactly what I wanted. The salon ambiance is very relaxing and hygienic. Only minor issue was the waiting time.",
      avatar: "AG",
      helpful: 18,
      verified: true
    },
    {
      id: 3,
      name: "Sneha Patel",
      rating: 5,
      date: "2024-09-05",
      service: "Facial & Cleanup",
      review: "Excellent facial treatment! My skin feels so smooth and glowing. The staff is very friendly and knowledgeable. The products they use are genuine and effective.",
      avatar: "SP",
      helpful: 31,
      verified: false
    },
    {
      id: 4,
      name: "Meera Jain",
      rating: 5,
      date: "2024-09-02",
      service: "Full Body Massage",
      review: "Most relaxing massage I've ever had! The therapist was skilled and the environment was so peaceful. All the stress from work just melted away. Will definitely come back!",
      avatar: "MJ",
      helpful: 27,
      verified: true
    },
    
  ];

  const totalReviews = 567; // Total number of reviews

  const nextReview = () => {
    setCurrentReview((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  const getAverageRating = () => {
    const total = reviews.reduce((sum, review) => sum + review.rating, 0);
    return (total / reviews.length).toFixed(1);
  };

  const getRatingDistribution = () => {
    // Custom distribution with higher counts for 4 and 5 stars
    return [320, 210, 25, 8, 4]; // 5-star to 1-star
  };

  return (
    <div className="w-full p-6 bg-gradient-to-b from-rose-200 to-pink-100 min-h-screen">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-gray-800 mb-2">Customer Reviews</h2>
          <p className="text-gray-600">See what our beautiful clients say about us</p>
        </div>

        {/* Trusted Customer Box */}
        <div className="mb-8 max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded-3xl shadow-2xl p-8 text-center text-white relative overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 bg-white/5 rounded-3xl"></div>
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full"></div>
            <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-white/10 rounded-full"></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-center gap-8 mb-6">
                <div className="text-center">
                  <div className="bg-white/20 rounded-2xl p-4 mb-3 inline-block">
                    <User className="w-8 h-8" />
                  </div>
                  <div className="text-3xl font-black">500+</div>
                  <div className="text-purple-100 text-sm font-medium">Happy Customers</div>
                </div>
                
                <div className="w-px h-16 bg-white/30"></div>
                
                <div className="text-center">
                  <div className="bg-white/20 rounded-2xl p-4 mb-3 inline-block">
                    <Star className="w-8 h-8 fill-yellow-300 text-yellow-300" />
                  </div>
                  <div className="text-3xl font-black">4.7/5</div>
                  <div className="text-purple-100 text-sm font-medium">Excellent Rating</div>
                </div>
              </div>
              
              <div className="flex items-center justify-center gap-4 text-sm">
                <div className="bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                  ✨ Premium Quality
                </div>
                <div className="bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                  🏆 Award Winning
                </div>
                <div className="bg-white/20 px-4 py-2 rounded-full backdrop-blur-sm">
                  💎 Trusted Brand
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
        {/* Rating Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
            <div className="text-center mb-6">
              <div className="text-6xl font-bold text-pink-600 mb-2">
                {getAverageRating()}
              </div>
              <div className="flex justify-center mb-2">
                                        {renderStars(Math.round(parseFloat(getAverageRating())))}
              </div>
              <p className="text-gray-600">Based on {totalReviews} reviews</p>
            </div>

            {/* Rating Distribution */}
            <div className="space-y-2">
              {getRatingDistribution().map((count, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <span className="w-2">{5 - index}</span>
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-amber-400 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${(count / totalReviews) * 100}%` }}
                    ></div>
                  </div>
                  <span className="w-8 text-right">{count}</span>
                </div>
              ))}
            </div>
          </div>


        </div>

        {/* Featured Review Carousel */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-pink-500 to-rose-600 p-6">
              <h3 className="text-2xl font-bold text-white mb-2">Featured Review</h3>
              <p className="text-pink-100">Swipe to see more customer experiences</p>
            </div>

            <div className="p-6">
              <div className="relative">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-pink-400 to-rose-500 rounded-full flex items-center justify-center text-white font-bold">
                    {reviews[currentReview].avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-gray-800">
                        {reviews[currentReview].name}
                      </h4>
                      {reviews[currentReview].verified && (
                        <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
                          ✓ Verified
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex">
                        {renderStars(reviews[currentReview].rating)}
                      </div>
                      <span className="text-sm text-gray-500">
                        • {reviews[currentReview].service}
                      </span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="w-4 h-4 mr-1" />
                      {new Date(reviews[currentReview].date).toLocaleDateString('en-IN')}
                    </div>
                  </div>
                </div>

                <p className="text-gray-700 mb-4 leading-relaxed text-lg">
                  "{reviews[currentReview].review}"
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <ThumbsUp className="w-4 h-4" />
                    <span>{reviews[currentReview].helpful} people found this helpful</span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={prevReview}
                      className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5 text-gray-600" />
                    </button>
                    <button
                      onClick={nextReview}
                      className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                    >
                      <ChevronRight className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Review Indicators */}
          <div className="flex justify-center mt-4 gap-2">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentReview(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentReview 
                    ? 'bg-pink-500 w-6' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>

      {/* All Reviews List */}
      <div className="mt-12 max-w-6xl mx-auto">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">All Reviews</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start space-x-4 mb-3">
                <div className="w-10 h-10 bg-gradient-to-r from-pink-400 to-rose-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {review.avatar}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-medium text-gray-800">{review.name}</h4>
                    {review.verified && (
                      <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">
                        ✓ Verified
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {renderStars(review.rating)}
                    </div>
                    <span className="text-sm text-gray-500">• {review.service}</span>
                  </div>
                </div>
              </div>

              <p className="text-gray-700 mb-3 text-sm leading-relaxed">
                "{review.review}"
              </p>

              <div className="flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {new Date(review.date).toLocaleDateString('en-IN')}
                </div>
                <div className="flex items-center gap-1">
                  <ThumbsUp className="w-3 h-3" />
                  {review.helpful} helpful
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="mt-6 text-center max-w-2xl mx-auto">
        <div className="bg-gradient-to-r from-pink-500 to-rose-600 rounded-lg p-4 text-white">
          <h3 className="text-base font-semibold mb-1">Ready to Experience Our Services?</h3>
          <p className="mb-3 text-xs">Book your appointment today!</p>
          <button 
            onClick={() => {
              // Method 1: Scroll to contact section
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              
              // Method 2: If using React Router, uncomment below:
              // navigate('/contact');
              
              // Method 3: External link to contact page, uncomment below:
              // window.location.href = '/contact';
            }}
            className="bg-white text-pink-600 px-4 py-2 rounded-full font-medium text-sm shadow-md 
            hover:bg-pink-50 hover:text-pink-700 hover:shadow-lg hover:scale-105 
            active:scale-95 transition-all duration-300 transform 
            hover:animate-none border border-pink-200 hover:border-pink-400"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default BeautySalonReviews;

