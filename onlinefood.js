try {
  const userName = prompt("Enter your name:");
  if (!userName) {
    alert("Name not entered. Exiting...");
    throw new Error("No name entered");
  }

  const wantsToOrder = confirm(`Hello ${userName}! Do you want to order food?`);
  if (!wantsToOrder) {
    alert("Goodbye! See you next time!");
    throw new Error("User declined to order");
  }

  const menu = {
    1: { name: "Pizza", price: 150 },
    2: { name: "Burger", price: 100 },
    3: { name: "Sandwich", price: 80 }
  };

  let menuText = "Menu:\n";
  for (let key in menu) {
    menuText += `${key} = ${menu[key].name} (₹${menu[key].price})\n`;
  }

  const choice = prompt(`${menuText}\nEnter the number of your choice:`);
  const selectedItem = menu[choice];

  if (!selectedItem) {
    alert("Invalid choice!");
    throw new Error("Invalid menu selection");
  }

  const quantityInput = prompt(`How many ${selectedItem.name}s would you like to order?`);
  const quantity = Number(quantityInput);

  if (isNaN(quantity) || quantity < 1) {
    alert("Invalid quantity!");
    throw new Error("Invalid quantity entered");
  }

  const total = selectedItem.price * quantity;

  const processBill = new Promise((resolve, reject) => {
    if (total > 0) {
      resolve(`You ordered ${quantity} ${selectedItem.name}${quantity > 1 ? "s" : ""}. Total = ₹${total}`);
    } else {
      reject("Error calculating bill!");
    }
  });

  processBill
    .then(message => alert(message))
    .catch(error => alert(error));

} catch (error) {
  alert(`Something went wrong: ${error.message}`);
}
