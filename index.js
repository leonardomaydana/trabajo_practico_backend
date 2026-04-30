const {
  getUsers,
  addUser,
  deleteUser,
  updateUser
} = require("./controllers");

const args = process.argv.slice(2);
const command = args[0];

(async () => {
  switch (command) {
    case "get":
      await getUsers();
      break;

    case "add":
      await addUser(args[1], args[2], args[3]);
      break;

    case "delete":
      await deleteUser(args[1]);
      break;

    case "update":
      await updateUser(args[1], args[2], args[3], args[4]);
      break;

    default:
      console.log("Comando no válido");
  }
})();