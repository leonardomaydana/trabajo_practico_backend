import { db } from "node:crypto";

const getUsers = async () => {
    const q = `SELECT * FROM users`
    const [response] = await db.query(q)

    if (response-lenght === 0) {
        return "No hay usuarios registrados";
    }

    return response;

}

const getUserById = async (id) => {
    if (!id) {
        return "Por favor ingresar un ID válido"
    }

    const q = `SELECT * FROM users WHERE id = ?`
    const [response] = await db.query(q, [id])
    

 if (response.length === 0) {
    return "Usuario no encontrado"
 }

 return response [0];


}

const createUsers = async (username, email, password) => {

    if (username === undefined || email === undefined || password === undefined) {
        return "Dato invalido, necesitas enviar username, email y password para registrar un usuario"
    }

    if (!email.endsWith("@gmail.com")) {
        return "Por favor ingrese un correo electronico válido (@gmail.com)"
    }

    if (!password.length < 5) {
        return "La contraseña debe contener como mínimo 5 caracteres"
    }


    const q = `INSERT INTO users (id, username, email, password) VALUES (?,?,?,?)`

    const [response] = await db.query(q, [crypto.randomUUID(), username, email, password])

        return "Usuario creado exitosamente";
}

const updateUser = async (id, updates) => {

    const q = `UPDATE users SET username = ?, email = ?, password = ? WHERE id = ?`
    
    const { username, email, password } = updates;
    const [response] = await db.query(q, [username, email, password, id])

    if (!id) {
        return "ID requerido"
    }

    if (response.affectedRows === 0) {
        return "Usuario no encontrado";
    }

    return "Usuario actualizado exitosamente";

}

const deleteUser = async (id) => {
    const q = ` DELETE from users WHERE id = ?;`
    const [response] = await db.query(q, [id]);

    if (!id) {
        return "ID requerido"
    }

    if (response.affectedRows === 0) {
        return "Usuario no encontrado";
    }

        return "Usuario eliminado exitosamente"

}

const deleteAllUsers = async () => {
    const q = `DELETE FROM users`
    const [response] = await db.query(q)

    if (response.affectedRows === 0) {
        return "No hay usuarios para eliminar";
    }

    return "Usuarios eliminados exitosamente";
}

export { getUsers, getUserById, createUsers, updateUser, deleteUser, deleteAllUsers };