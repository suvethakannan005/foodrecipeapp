const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const cors = require("cors");
const connectDb = require("./config/database");
const authroutes = require("./routes/authroutes");
const recipeRoutes = require("./routes/reciperoutes");
const categoryRoutes = require("./routes/category");
const favoriteRoutes = require("./routes/favoriteroutes");
const reviewRoutes = require("./routes/reviewroutes");
const commentRoutes = require("./routes/commentroutes");
const profileRoutes = require("./routes/profileroutes");
const mealPlanRoutes = require("./routes/mealplanroutes");
const shoppingListRoutes = require("./routes/shoppingroutes");
const recommendationRoutes = require("./routes/recommendationroutes");
const adminRoutes = require("./routes/adminroutes");
const dns = require("dns")
dns.setServers(["8.8.8.8", "8.8.4.4"]);


const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth",authroutes);
app.use("/api/recipes",recipeRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/favorites", favoriteRoutes);
app.use("/api/reviews",reviewRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/meal-plans", mealPlanRoutes);
app.use("/api/shopping-list", shoppingListRoutes);
app.use("/api/recommendations", recommendationRoutes);
app.use("/api/admin", adminRoutes);
connectDb();

app.get("/",(req,res)=>{
    res.send("Api is running");

});

const PORT = process.env.PORT || 3005;
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});
