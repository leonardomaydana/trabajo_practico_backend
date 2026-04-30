const main = async () => {

    try {
        switch(operacion) {

            case "get":
                resultado = await getUsers()
                if (Array.isArray(resultado)) {
                    console.table(resultado)
                } else {
                    console.log(resultado)
                }
                break

            case "getById":
                resultado = await getUserById(params[1])
                if (resultado && typeof resultado === "object") {
                    console.table([resultado])
                } else {
                    console.log(resultado)
                }
                break

            case "add":
                resultado = await createUsers(params[1], params[2], params[3])
                console.log(resultado)
                break

            case "update": {
                const username = params[1];
                const email = params[2];
                const password = params[3];
                const id = params[4];

                if (!id) {
                    resultado = "ID requerido";
                    break;
                }

                resultado = await updateUser(id, { username, email, password });
                console.log(resultado);
                break;
            }

            case "delete":
                resultado = await deleteUser(params[1])
                console.log(resultado)
                break

            case "deleteAll":
                resultado = await deleteAllUsers()
                console.log(resultado)
                break;

            default:
                resultado = "Operación inválida";
        }

        console.log(resultado);

    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        setTimeout(() => {
            process.exit(1)
        }, 1000)
    }
}

main();