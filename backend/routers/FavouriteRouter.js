const express = require('express');
const router = express.Router();
const Favourite = require('../models/FavouriteModel');



router.post('/add', (req, res) => {
    const { hruserid, candidate_id } = req.body;

    if (!hruserid || !candidate_id) {
        return res.status(400).json({ success: false, message: "hruserid and candidate_id are required." });
    }

    Favourite.checkIfStudent(candidate_id, (err, isStudent) => {
        if (err) {
            return res.status(500).json({ success: false, message: "Error checking candidate." });
        }

        if (!isStudent) {
            return res.status(400).json({ success: false, message: "Candidate is not a student or does not exist." });
        }

        Favourite.addFavourite(hruserid, candidate_id, (response) => {
            if (response.status) {
                res.status(201).json({ success: true, favouriteId: response.favouriteId, message: "Favourite added successfully." });
            } else {
                res.status(500).json({ success: false, message: response.message });
            }
        });
    });
});


router.get('/list/:hruserid', (req, res) => {
    const { hruserid } = req.params;

    if (!hruserid) {
        return res.status(400).json({ success: false, message: "hruserid is required." });
    }

    Favourite.favouriteListByhrid(hruserid, (response) => {
        if (response.user && response.user.status) {
            res.status(200).json(response);
        } else {
            res.status(500).json({ success: false, message: response.message });
        }
    });
});



router.delete('/remove/:id/:candidate_id', (req, res) => {
    const { id, candidate_id } = req.params;

    if (!id || !candidate_id) {
        return res.status(400).json({ success: false, message: "id and candidate_id are required." });
    }

    Favourite.removeFavourite(id, candidate_id, (response) => {
        if (response.status) {
            res.status(200).json({ success: true, message: "Favourite removed successfully." });
        } else {
            res.status(500).json({ success: false, message: response.message });
        }
    });
});


router.get('/search/candidate', (req, res) => {
    const query = req.query.q;
  
    if (!query) {
      return res.status(400).json({
        status: false,
        message: 'Please provide a search query.'
      });
    }
  
    Favourite.searchCandidate(query, (result) => {
      if (result.status) {
        res.status(200).json({
          message: "User's List",
          user: {
            status: true,
            user: result.data
          }
        });
      } else {
        res.status(500).json({
          status: false,
          message: result.msg
        });
      }
    });
  });
  
  router.get('/favorites/search', (req, res) => {
    const query = req.query.q;
  
    if (!query) {
        return res.status(400).json({
            status: false,
            message: 'Please provide a search query.'
        });
    }
  
    Favourite.searchFavoriteUsers(query, (result) => {
        if (result.status) {
            res.status(200).json({
                message: "Favorites List",
                user: {
                    status: true,
                    user: result.data
                }
            });
        } else {
            res.status(500).json({
                status: false,
                message: result.msg
            });
        }
    });
  });

module.exports = router;