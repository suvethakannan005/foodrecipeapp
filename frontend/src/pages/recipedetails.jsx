import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Heart, Clock, Users, Star, Edit, Trash2 ,MessageCircle} from "lucide-react";
import Sidebar from "../components/sidebar";
import Header from "../components/header";
import API from "../api";
import "./recipedetails.css";

function RecipeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [recipe, setRecipe] = useState(null);
  const [profile, setProfile] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true);
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  const [rating, setRating] = useState(0);
  const [ratingLoading, setRatingLoading] = useState(false);
   const [comments, setComments] = useState([]);
const [newComment, setNewComment] = useState("");
const [editingComment, setEditingComment] = useState(null);
const [editText, setEditText] = useState("");
const [commentLoading, setCommentLoading] = useState(false);
  useEffect(() => {
    fetchRecipe();
    fetchFavoriteStatus();
    fetchProfile();
    fetchComments();
  }, [id]);
const fetchComments = async () => {
  try {
    const response = await API.get(`/comments/${id}`);
    setComments(response.data.comments || []);
  } catch (error) {
    console.log("Comments loading failed:", error);
  }
};
  const fetchRecipe = async () => {
    try {
      setLoading(true);
      const response = await API.get(`/recipes/${id}`);
      const data = response.data.recipe || response.data;
      setRecipe(data);
    } catch (error) {
      console.log("Recipe loading failed:", error);
      setRecipe(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchProfile = async () => {
    try {
      const response = await API.get("/profile");
      setProfile(response.data.user || response.data);
    } catch (error) {
      console.log("Profile loading failed:", error);
    }
  };

  const fetchFavoriteStatus = async () => {
    try {
      const response = await API.get("/favorites");
      const favorites = response.data.favorites || [];

      const exists = favorites.some(
        item => (item.recipe?._id || item.recipe) === id
      );

      setIsFavorite(exists);
    } catch (error) {
      console.log("Favorite loading failed:", error);
    }
  };

  const handleFavorite = async () => {
    if (favoriteLoading) return;

    try {
      setFavoriteLoading(true);

      if (isFavorite) {
        await API.delete(`/favorites/${id}`);
        setIsFavorite(false);
      } else {
        await API.post(`/favorites/${id}`);
        setIsFavorite(true);
      }
    } catch (error) {
      alert(error.response?.data?.message || "Unable to update favourites");
    } finally {
      setFavoriteLoading(false);
    }
  };

  const isOwner =
    profile &&
    recipe &&
    (recipe.createdBy?._id || recipe.createdBy) === profile._id;

  const isAdmin = profile?.role === "admin";

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this recipe?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/recipes/${id}`);
      alert("Recipe deleted successfully!");
      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Recipe deletion failed");
    }
  };

  const handleRating = async (value) => {
    try {
      setRatingLoading(true);
      await API.post(`/recipes/${id}/rating`, { rating: value });
      setRating(value);
      await fetchRecipe();
      alert("Rating submitted successfully!");
    } catch (error) {
      alert(error.response?.data?.message || "Rating submission failed");
    } finally {
      setRatingLoading(false);
    }
  };
const handleAddComment = async (e) => {
  e.preventDefault();

  if (!newComment.trim()) return;

  try {
    setCommentLoading(true);

    await API.post(`/comments/${id}`, {
      comment: newComment
    });

    setNewComment("");
    await fetchComments();
  } catch (error) {
    alert(error.response?.data?.message || "Comment submission failed");
  } finally {
    setCommentLoading(false);
  }
};
const handleEditComment = async (commentId) => {
  if (!editText.trim()) return;

  try {
    await API.put(`/comments/${commentId}`, {
      comment: editText
    });

    setEditingComment(null);
    setEditText("");
    await fetchComments();
  } catch (error) {
    alert(error.response?.data?.message || "Comment update failed");
  }
};

const handleDeleteComment = async (commentId) => {
  const confirmDelete = window.confirm("Delete this comment?");

  if (!confirmDelete) return;

  try {
    await API.delete(`/comments/${commentId}`);
    await fetchComments();
  } catch (error) {
    alert(error.response?.data?.message || "Comment deletion failed");
  }
};
  if (loading) {
    return <div className="details-loading">Loading recipe...</div>;
  }

  if (!recipe) {
    return <div className="details-loading">Recipe not found.</div>;
  }

  return (
    <div className="details-page">
      <Sidebar />

      <main className="details-content">
        <Header />

        <section className="details-card">
          <div className="details-left">
            {recipe.recipeImage && (
              <img
                src={recipe.recipeImage}
                alt={recipe.title}
                className="details-recipe-image"
              />
            )}

            <div className="details-info">
              <h1>{recipe.title}</h1>
              <p>{recipe.description}</p>

              <div className="details-stats">
                <span>
                  <Star size={17} />
                  {recipe.averageRating
                    ? recipe.averageRating.toFixed(1)
                    : "No rating"} ({recipe.ratingCount || 0})
                </span>

                <span>
                  <Clock size={17} />
                  {Number(recipe.preparationTime || 0) +
                    Number(recipe.cookingTime || 0)} Minutes
                </span>

                <span>
                  <Users size={17} /> {recipe.servings} Servings
                </span>
              </div>

              <button
                className="details-favourite"
                onClick={handleFavorite}
                disabled={favoriteLoading}
              >
                <Heart
                  size={18}
                  fill={isFavorite ? "red" : "none"}
                  color={isFavorite ? "red" : "currentColor"}
                />
                {isFavorite ? "Remove from Favourites" : "Add to Favourites"}
              </button>

              <div className="details-rating">
                <h2>Rate this Recipe</h2>

                <div className="details-stars">
                  {[1, 2, 3, 4, 5].map(value => (
                    <button
                      key={value}
                      type="button"
                      disabled={ratingLoading}
                      onClick={() => handleRating(value)}
                    >
                      <Star
                        size={27}
                        fill={value <= rating ? "#e5aa27" : "none"}
                        color="#e5aa27"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {(isOwner || isAdmin) && (
                <div className="details-owner-actions">
                  <button onClick={() => navigate(`/add-recipe/${id}`)}>
                    <Edit size={17} /> Edit Recipe
                  </button>

                  <button onClick={handleDelete}>
                    <Trash2 size={17} /> Delete Recipe
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="details-right">
            <div className="details-section">
              <h2>Ingredients</h2>

              {recipe.ingredients?.length > 0 ? (
                <ul>
                  {recipe.ingredients.map((item, index) => (
                    <li key={index}>
                      {item.name} - {item.quantity}
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No ingredients available.</p>
              )}
            </div>

            <div className="details-section">
              <h2>Instructions</h2>

              {recipe.instructions?.length > 0 ? (
                <ol>
                  {recipe.instructions.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>
              ) : (
                <p>No instructions available.</p>
              )}
            </div>
          </div>
        </section>
        <section className="details-comments">
  <h2>
    <MessageCircle size={22} /> Comments ({comments.length})
  </h2>

  <form onSubmit={handleAddComment} className="comment-form">
    <textarea
      placeholder="Share your thoughts about this recipe..."
      value={newComment}
      onChange={(e) => setNewComment(e.target.value)}
    />

    <button type="submit" disabled={commentLoading}>
      {commentLoading ? "Posting..." : "Post Comment"}
    </button>
  </form>

  <div className="comments-list">
    {comments.length > 0 ? (
      comments.map((item) => (
        <div className="comment-card" key={item._id}>
          <div className="comment-user">
            <strong>{item.user?.name || "User"}</strong>
            <span>
              {new Date(item.createdAt).toLocaleDateString()}
            </span>
          </div>

          {editingComment === item._id ? (
            <div className="comment-edit">
              <textarea
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />

              <button onClick={() => handleEditComment(item._id)}>
                Save
              </button>

              <button onClick={() => setEditingComment(null)}>
                Cancel
              </button>
            </div>
          ) : (
            <p>{item.comment}</p>
          )}

          {profile &&
            (item.user?._id === profile._id || isAdmin) &&
            editingComment !== item._id && (
              <div className="comment-actions">
                <button
                  onClick={() => {
                    setEditingComment(item._id);
                    setEditText(item.comment);
                  }}
                >
                  Edit
                </button>

                <button onClick={() => handleDeleteComment(item._id)}>
                  Delete
                </button>
              </div>
            )}
        </div>
      ))
    ) : (
      <p>No comments yet. Be the first to comment!</p>
    )}
  </div>
</section>
      </main>
    </div>
  );
}

export default RecipeDetails;