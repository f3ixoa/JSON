//1
/*
localStorage.setItem("greeting","Привет,мир!")
const message = localStorage.getItem("greeting")
console.log(message)
*/

//2
/*
localStorage.setItem("greeting","Привет,мир!")
localStorage.removeItem("greeting")
let message = localStorage.getItem("greeting")
console.log(message)
*/

//3
/*
let user = {
    name: "Ruslan",
    age: 21
}
let userJSON = JSON.stringify(user)
localStorage.setItem("user",userJSON)
let gettingUserJSON = localStorage.getItem("user")
const parsedUserJSON = JSON.parse(gettingUserJSON)
console.log(parsedUserJSON)

//4
parsedUserJSON.country = "Kazakhstan"
localStorage.setItem("user",JSON.stringify(parsedUserJSON))
let updateUserJSON = JSON.parse(localStorage.getItem("user"))
console.log(updateUserJSON)
*/

//5
/*
localStorage.removeItem("user"); //если хотите проверить первое условие то удалите эту строку



if(localStorage.getItem("user")){
    let savedUser = JSON.parse(localStorage.getItem("user"))
    console.log("Пользователь существует:",savedUser)
}
else{
    let user = {
        name: "Meruert",
        age : 18
    }
    localStorage.setItem("user",JSON.stringify(user))
    console.log("Пользователь создан и сохранен",user)
}
*/

//6
/*
localStorage.clear()
console.log(localStorage)
*/

//7
/*
let tasks = [
    {title: "Сделать ДЗ", completed: false},
    {title: "Подготовиться к тесту", completed: true},
    {title: "Убраться дома", completed: true}
]
localStorage.setItem("tasks",JSON.stringify(tasks))
let savedArray = JSON.parse(localStorage.getItem("tasks"))
console.log(savedArray)

//8
tasks[0].completed = true
localStorage.setItem("tasks",JSON.stringify(tasks))
let updatedTasks = JSON.parse(localStorage.getItem("tasks"))
console.log(updatedTasks)
*/