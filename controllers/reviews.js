const Listing = require("../models/listing");
const Review = require("../models/review");

module.exports.createReview = async (req, res) => {
  let listing = await Listing.findById(req.params.id);
  let newReview = new Reviews(req.body.review);
  newReview.author = req.user._id;
  listing.reviews.push(newReview);

  await newReview.save();
  await listing.save();
  req.flash("success", "New Review created!");

  res.redirect(`/listings/${listing._id}`);
};

module.exports.destroyReview = async (req, res) => {
  let { id, reviewId } = req.params;

  // Listing se review reference hatana
  await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });

  // Review document delete karna
  await Reviews.findByIdAndDelete(reviewId);

  req.flash("success", "New Review Deleted!");

  // Redirect karna wapas listing page pe
  res.redirect(`/listings/${id}`);
};
