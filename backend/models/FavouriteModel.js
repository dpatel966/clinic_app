const db = require("../database/db");

class FavouriteModel {
    checkIfStudent(candidate_id, callback) {
        const conn = db(); // Assuming db() returns a MySQL connection

        conn.query('SELECT COUNT(*) AS count FROM user WHERE userid = ? AND role = "student"', [candidate_id], (err, results) => {
            conn.end(); // Close the database connection

            if (err) {
                callback(err, null);
            } else {
                const count = results[0].count;
                callback(null, count > 0);
            }
        });
    }

    // addFavourite(hruserid, candidate_id, callback) {
    //     const conn = db(); // Assuming db() returns a MySQL connection

    //     conn.query('INSERT INTO favourites (hruserid, candidate_id, date, status) VALUES (?, ?, NOW(), true)', [hruserid, candidate_id], (err, results) => {
    //         conn.end(); // Close the database connection

    //         if (err) {
    //             callback({ status: false, message: "Error adding favourite." });
    //         } else {
    //             const insertId = results.insertId;
    //             callback({ status: true, favouriteId: insertId });
    //         }
    //     });
    // }


    addFavourite(hruserid, candidate_id, callback) {
        const conn = db(); // Assuming db() returns a MySQL connection

        conn.beginTransaction(err => {
            if (err) {
                conn.end();
                callback({ status: false, message: "Error starting transaction." });
                return;
            }

            const insertQuery = 'INSERT INTO favourites (hruserid, candidate_id, date, status) VALUES (?, ?, NOW(), true)';
            const updateQuery = 'UPDATE user SET favstatus = true WHERE userid = ?';

            conn.query(insertQuery, [hruserid, candidate_id], (err, results) => {
                if (err) {
                    conn.rollback(() => {
                        conn.end();
                        callback({ status: false, message: "Error adding favourite." });
                    });
                    return;
                }

                const favouriteId = results.insertId;

                conn.query(updateQuery, [candidate_id], (err, results) => {
                    if (err) {
                        console.log(err)
                        conn.rollback(() => {
                            conn.end();
                            callback({ status: false, message: "Error updating user favstatus." });
                        });
                        return;
                    }

                    conn.commit(err => {
                        if (err) {
                            conn.rollback(() => {
                                conn.end();
                                callback({ status: false, message: "Error committing transaction." });
                            });
                            return;
                        }

                        conn.end();
                        callback({ status: true, favouriteId: favouriteId, message: "Favourite added successfully." });
                    });
                });
            });
        });
    }


    removeFavourite(id, candidate_id, callback) {
        const conn = db(); // Assuming db() returns a MySQL connection

        const deleteQuery = 'DELETE FROM favourites WHERE id = ?';
        const updateQuery = 'UPDATE user SET favstatus = false WHERE userid = ?';

        conn.beginTransaction(err => {
            if (err) {
                conn.end();
                callback({ status: false, message: "Error starting transaction." });
                return;
            }

            conn.query(deleteQuery, [id], (err, deleteResult) => {
                if (err || deleteResult.affectedRows === 0) {
                    conn.rollback(() => {
                        conn.end();
                        callback({ status: false, message: "not found / Error deleting favourite." });
                    });
                    return;
                }

                conn.query(updateQuery, [candidate_id], (err, updateResult) => {
                    if (err) {
                        conn.rollback(() => {
                            conn.end();
                            callback({ status: false, message: "Error updating user favstatus." });
                        });
                        return;
                    }

                    conn.commit(err => {
                        if (err) {
                            conn.rollback(() => {
                                conn.end();
                                callback({ status: false, message: "Error committing transaction." });
                            });
                            return;
                        }

                        conn.end();
                        callback({ status: true, message: "Favourite removed successfully." });
                    });
                });
            });
        });
    }

    favouriteListByhrid(hruserid, callback) {
        const conn = db(); // Assuming db() returns a MySQL connection

        const query = `
            SELECT f.*, u.userid, u.name, u.education, u.contact, u.email , u.role
            FROM favourites f
            JOIN user u ON f.candidate_id = u.userid
            WHERE f.hruserid = ?
        `;

        conn.query(query, [hruserid], (err, results) => {
            conn.end(); // Close the database connection

            if (err) {
                callback({ status: false, message: "Error fetching favourites." });
            } else {
                const userList = results.map(row => ({
                    id: row.id,
                    hruserid: row.hruserid,
                    userid: row.userid,
                    name: row.name,
                    education: row.education,
                    contact: row.contact,
                    email: row.email,
                    role: row.role
                }));

                callback({
                    message: "My Favourite Students List",
                    user: {
                        status: true,
                        user: userList
                    }
                });
            }
        });
    }

    searchCandidate(query, callback) {
        const conn = db();
        const sqlQuery = `
            SELECT 
                u.userid, 
                u.name, 
                u.education, 
                u.contact, 
                u.email, 
                u.role,
                f.id AS id,  
                f.hruserid,  
                f.candidate_id, 
                IF(f.candidate_id IS NOT NULL, true, false) AS favstatus
            FROM 
                user u
            LEFT JOIN 
                favourites f ON u.userid = f.candidate_id
            WHERE 
                u.email = ? OR  
                u.contact = ?
        `;
        const values = [query, query];

        conn.query(sqlQuery, values, (err, results) => {
            conn.end();
            if (err) {
                console.error("Error executing query:", err);
                callback({ status: false, msg: err.message });
            } else {
                callback({ status: true, data: results });
            }
        });
    }


    searchFavoriteUsers(query, callback) {
        const conn = db();
        const sqlQuery = `
            SELECT 
                u.userid, 
                u.name, 
                u.education, 
                u.contact, 
                u.email, 
                u.role, 
                u.favstatus,
                f.id AS id,
                f.hruserid, 
                f.candidate_id,
                IF(f.candidate_id IS NOT NULL, 1, 0) AS favstatus_flag
            FROM 
                user u
            INNER JOIN 
                favourites f ON u.userid = f.candidate_id 
            WHERE  
                u.email LIKE ? OR 
                u.name LIKE ? OR 
                u.contact LIKE ?
        `;
        const values = [`%${query}%`, `%${query}%`, `%${query}%`];

        conn.query(sqlQuery, values, (err, results) => {
            conn.end();
            if (err) {
                console.error("Error executing query:", err);
                callback({ status: false, msg: err.message });
            } else {
                callback({ status: true, data: results });
            }
        });
    }

}

module.exports = new FavouriteModel;