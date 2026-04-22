var exercises = []
// i put all the exercises in one by one
exercises.push({name: "Bench Press", category: "Push", muscle: "Chest", sets: 4, reps: "6-8", difficulty: "Intermediate", equipment: "Barbell"})
exercises.push({name: "Overhead Press", category: "Push", muscle: "Shoulders", sets: 4, reps: "8-10", difficulty: "Intermediate", equipment: "Barbell"})
exercises.push({name: "Incline Dumbbell Press", category: "Push", muscle: "Upper Chest", sets: 3, reps: "10-12", difficulty: "Intermediate", equipment: "Dumbbells"})
exercises.push({name: "Tricep Dips", category: "Push", muscle: "Triceps", sets: 3, reps: "10-12", difficulty: "Beginner", equipment: "Bodyweight"})
exercises.push({name: "Lateral Raises", category: "Push", muscle: "Side Delts", sets: 4, reps: "12-15", difficulty: "Beginner", equipment: "Dumbbells"})
exercises.push({name: "Push-Ups", category: "Push", muscle: "Chest", sets: 3, reps: "15-20", difficulty: "Beginner", equipment: "Bodyweight"})
exercises.push({name: "Pull-Ups", category: "Pull", muscle: "Lats", sets: 4, reps: "6-10", difficulty: "Advanced", equipment: "Bar"})
exercises.push({name: "Barbell Row", category: "Pull", muscle: "Mid Back", sets: 4, reps: "8-10", difficulty: "Intermediate", equipment: "Barbell"})
exercises.push({name: "Cable Row", category: "Pull", muscle: "Mid Back", sets: 3, reps: "10-12", difficulty: "Beginner", equipment: "Cable"})
exercises.push({name: "Face Pulls", category: "Pull", muscle: "Rear Delts", sets: 3, reps: "15-20", difficulty: "Beginner", equipment: "Cable"})
exercises.push({name: "Bicep Curls", category: "Pull", muscle: "Biceps", sets: 3, reps: "10-12", difficulty: "Beginner", equipment: "Dumbbells"})
exercises.push({name: "Hammer Curls", category: "Pull", muscle: "Brachialis", sets: 3, reps: "10-12", difficulty: "Beginner", equipment: "Dumbbells"})
exercises.push({name: "Back Squat", category: "Legs", muscle: "Quads", sets: 4, reps: "5-8", difficulty: "Advanced", equipment: "Barbell"})
exercises.push({name: "Romanian Deadlift", category: "Legs", muscle: "Hamstrings", sets: 3, reps: "8-10", difficulty: "Intermediate", equipment: "Barbell"})
exercises.push({name: "Leg Press", category: "Legs", muscle: "Quads", sets: 4, reps: "10-12", difficulty: "Beginner", equipment: "Machine"})
exercises.push({name: "Walking Lunges", category: "Legs", muscle: "Quads / Glutes", sets: 3, reps: "12 each leg", difficulty: "Beginner", equipment: "Bodyweight"})
exercises.push({name: "Leg Curl", category: "Legs", muscle: "Hamstrings", sets: 3, reps: "10-12", difficulty: "Beginner", equipment: "Machine"})
exercises.push({name: "Calf Raises", category: "Legs", muscle: "Calves", sets: 4, reps: "15-20", difficulty: "Beginner", equipment: "Machine"})
exercises.push({name: "Plank", category: "Core", muscle: "Abs", sets: 3, reps: "60 sec", difficulty: "Beginner", equipment: "Bodyweight"})
exercises.push({name: "Hanging Leg Raise", category: "Core", muscle: "Lower Abs", sets: 3, reps: "10-15", difficulty: "Advanced", equipment: "Bar"})
exercises.push({name: "Ab Wheel Rollout", category: "Core", muscle: "Abs", sets: 3, reps: "8-12", difficulty: "Intermediate", equipment: "Ab Wheel"})
exercises.push({name: "Cable Crunch", category: "Core", muscle: "Abs", sets: 3, reps: "12-15", difficulty: "Beginner", equipment: "Cable"})

// update the total number at top
document.getElementById("total-count").textContent = exercises.length

// favourites list
var myFavourites = []

// show all the cards on screen
function showAllCards() {
  var grid = document.getElementById("exercise-grid")
  grid.innerHTML = ""

  for (var i = 0; i < exercises.length; i++) {
    var ex = exercises[i]

    var card = document.createElement("div")
    card.className = "card"

    card.innerHTML = "<h3>" + ex.name + "</h3>" +
      "<p><b>Category:</b> " + ex.category + "</p>" +
      "<p><b>Muscle:</b> " + ex.muscle + "</p>" +
      "<p><b>Equipment:</b> " + ex.equipment + "</p>" +
      "<p><b>Sets:</b> " + ex.sets + " &nbsp; <b>Reps:</b> " + ex.reps + "</p>" +
      "<p><b>Difficulty:</b> " + ex.difficulty + "</p>" +
      "<button onclick='addToFavourites(\"" + ex.name + "\")'>♡ Add Fav</button>"

    grid.appendChild(card)
  }

  document.getElementById("showing-count").textContent = exercises.length
}

// search function
// i tried doing this a different way first but it didnt work
// this way checks if the name has the thing u typed

function searchExercises() {
  var whatUserTyped = document.getElementById("search-input").value
  var lower = whatUserTyped.toLowerCase()

  var grid = document.getElementById("exercise-grid")
  grid.innerHTML = ""
  var howManyFound = 0

  for (var i = 0; i < exercises.length; i++) {
    var ex = exercises[i]
    var exNameLower = ex.name.toLowerCase()

    // .includes() checks if the word is inside the name
    if (exNameLower.includes(lower)) {

      var card = document.createElement("div")
      card.className = "card"
      card.innerHTML = "<h3>" + ex.name + "</h3>" +
        "<p><b>Category:</b> " + ex.category + "</p>" +
        "<p><b>Muscle:</b> " + ex.muscle + "</p>" +
        "<p><b>Equipment:</b> " + ex.equipment + "</p>" +
        "<p><b>Sets:</b> " + ex.sets + " &nbsp; <b>Reps:</b> " + ex.reps + "</p>" +
        "<p><b>Difficulty:</b> " + ex.difficulty + "</p>" +
        "<button onclick='addToFavourites(\"" + ex.name + "\")'>♡ Add Fav</button>"
      grid.appendChild(card)
      howManyFound = howManyFound + 1
    }
  }

  document.getElementById("showing-count").textContent = howManyFound

  if (howManyFound == 0) {
    grid.innerHTML = "<p style='color:red;'>nothing found :(</p>"
  }
}

// filter by category
// this is basically the same as search but for category

function filterCategory(categoryName) {
  var grid = document.getElementById("exercise-grid")
  grid.innerHTML = ""
  var count = 0

  for (var i = 0; i < exercises.length; i++) {
    var ex = exercises[i]

    if (ex.category == categoryName) {
      var card = document.createElement("div")
      card.className = "card"
      card.innerHTML = "<h3>" + ex.name + "</h3>" +
        "<p><b>Category:</b> " + ex.category + "</p>" +
        "<p><b>Muscle:</b> " + ex.muscle + "</p>" +
        "<p><b>Equipment:</b> " + ex.equipment + "</p>" +
        "<p><b>Sets:</b> " + ex.sets + " &nbsp; <b>Reps:</b> " + ex.reps + "</p>" +
        "<p><b>Difficulty:</b> " + ex.difficulty + "</p>" +
        "<button onclick='addToFavourites(\"" + ex.name + "\")'>♡ Add Fav</button>"
      grid.appendChild(card)
      count = count + 1
    }
  }

  document.getElementById("showing-count").textContent = count
}

// add to favourites
function addToFavourites(exerciseName) {

  // check if already saved
  var alreadySaved = false
  for (var i = 0; i < myFavourites.length; i++) {
    if (myFavourites[i] == exerciseName) {
      alreadySaved = true
    }
  }

  if (alreadySaved == true) {
    alert("you already saved this one!")
  } else {
    myFavourites.push(exerciseName)
    alert("added " + exerciseName + " to favourites!")
    document.getElementById("fav-count").textContent = myFavourites.length
  }
}

// show only favourites
function showFavourites() {
  var grid = document.getElementById("exercise-grid")
  grid.innerHTML = ""

  if (myFavourites.length == 0) {
    grid.innerHTML = "<p style='color: red;'>u have no favourites yet! add some first</p>"
    return
  }

  // go through favourites list
  for (var i = 0; i < myFavourites.length; i++) {
    var favName = myFavourites[i]

    // now find the exercise that matches this name
    for (var j = 0; j < exercises.length; j++) {
      if (exercises[j].name == favName) {
        var ex = exercises[j]

        var card = document.createElement("div")
        card.className = "fav-card"
        card.innerHTML = "<h3>⭐ " + ex.name + "</h3>" +
          "<p><b>Category:</b> " + ex.category + "</p>" +
          "<p><b>Muscle:</b> " + ex.muscle + "</p>" +
          "<p><b>Equipment:</b> " + ex.equipment + "</p>" +
          "<p><b>Sets:</b> " + ex.sets + " &nbsp; <b>Reps:</b> " + ex.reps + "</p>" +
          "<p><b>Difficulty:</b> " + ex.difficulty + "</p>" +
          "<button onclick='removeFav(\"" + ex.name + "\")'>✕ Remove</button>"
        grid.appendChild(card)
      }
    }
  }

  document.getElementById("showing-count").textContent = myFavourites.length
}

// remove from favourites
// i couldnt figure out splice so i just made a new array without that item
function removeFav(exerciseName) {
  var newList = []
  for (var i = 0; i < myFavourites.length; i++) {
    if (myFavourites[i] != exerciseName) {
      newList.push(myFavourites[i])
    }
  }
  myFavourites = newList
  document.getElementById("fav-count").textContent = myFavourites.length
  // refresh so the card disappears
  showFavourites()
}

// load cards when page opens
showAllCards()
