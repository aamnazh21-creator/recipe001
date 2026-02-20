const recipes = [
    { title: 'Spaghetti Carbonara', ingredients: ['Spaghetti', 'Eggs', 'Parmesan cheese', 'Pancetta', 'Black pepper'], instructions: 'Cook spaghetti. Fry pancetta. Mix eggs and cheese. Combine all and serve.' },
    { title: 'Chicken Tikka Masala', ingredients: ['Chicken', 'Yogurt', 'Spices', 'Tomato sauce', 'Onions'], instructions: 'Marinate chicken. Cook with spices and sauce. Serve with rice.' },
    { title: 'Beef Tacos', ingredients: ['Ground beef', 'Taco shells', 'Lettuce', 'Tomatoes', 'Cheese'], instructions: 'Cook beef. Fill tacos with beef and toppings.' },
    { title: 'Vegetable Stir Fry', ingredients: ['Mixed vegetables', 'Soy sauce', 'Garlic', 'Ginger'], instructions: 'Stir fry vegetables with sauce, garlic, and ginger.' },
    { title: 'Caesar Salad', ingredients: ['Romaine lettuce', 'Croutons', 'Caesar dressing', 'Parmesan cheese'], instructions: 'Toss ingredients together and serve.' },
    { title: 'Chocolate Chip Cookies', ingredients: ['Flour', 'Sugar', 'Butter', 'Chocolate chips', 'Eggs'], instructions: 'Mix ingredients and bake at 350°F for 10-12 minutes.' },
    { title: 'Margarita Pizza', ingredients: ['Pizza dough', 'Tomato sauce', 'Mozzarella cheese', 'Basil'], instructions: 'Spread sauce on dough. Add cheese and basil, bake.' },
    { title: 'Lentil Soup', ingredients: ['Lentils', 'Carrots', 'Celery', 'Onions', 'Spices'], instructions: 'Cook all ingredients in broth until lentils are tender.' }
];

function createRecipeCard(recipe) {
    const card = document.createElement('div');
    card.className = 'recipe-card';
    card.innerHTML = `<h2>${recipe.title}</h2><ul>${recipe.ingredients.map(ingredient => `<li>${ingredient}</li>`).join('')}</ul><p>${recipe.instructions}</p>`;
    return card;
}

function renderRecipes() {
    const recipeContainer = document.getElementById('recipe-container');
    recipes.forEach(recipe => {
        const recipeCard = createRecipeCard(recipe);
        recipeContainer.appendChild(recipeCard);
    });
}

// Initialization call
document.addEventListener('DOMContentLoaded', renderRecipes);