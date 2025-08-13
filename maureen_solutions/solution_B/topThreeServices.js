// Challenge: Given a list of services with ratings, return the top 3 in descending order.

function topThreeServices(services) {
  return services
    .sort((a, b) => b.rating - a.rating) // Sort in descending order by rating
    .slice(0, 3); // Get top 3
}

// Example usage:
const services = [
  { name: "Tutoring", rating: 4.6 },
  { name: "Food Delivery", rating: 4.9 },
  { name: "Tech Support", rating: 4.3 },
  { name: "Child Care", rating: 4.8 }
];

console.log(topThreeServices(services));