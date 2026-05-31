const express = require('express');
const router = express.Router();

const User = require('../models/user');
const Candidate = require('../models/candidate');
const { jwtAuthMiddleware } = require('../jwt');

const checkAdminRole = async (userID) => {
  try {
    const user = await User.findById(userID);
    return user && user.role === 'admin';
  } catch (err) {
    return false;
  }
};

// ADD CANDIDATE - ADMIN ONLY
router.post('/', jwtAuthMiddleware, async (req, res) => {
  try {
    if (!(await checkAdminRole(req.user.id))) {
      return res.status(403).json({
        message: 'User does not have admin role'
      });
    }

    const newCandidate = new Candidate(req.body);
    const response = await newCandidate.save();

    res.status(200).json({
      message: 'Candidate added successfully',
      response
    });
  } catch (err) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: err.message
    });
  }
});

// GET ALL CANDIDATES
router.get('/', async (req, res) => {
  try {
    const candidates = await Candidate.find({}, 'name party age voteCount');
    res.status(200).json(candidates);
  } catch (err) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: err.message
    });
  }
});

// LIVE VOTE COUNT
// IMPORTANT: this route must be before /vote/:candidateID
router.get('/vote/count', async (req, res) => {
  try {
    const candidates = await Candidate.find()
      .sort({ voteCount: -1 })
      .select('name party voteCount');

    const voteRecord = candidates.map((candidate) => {
      return {
        _id: candidate._id,
        name: candidate.name,
        party: candidate.party,
        count: candidate.voteCount
      };
    });

    res.status(200).json(voteRecord);
  } catch (err) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: err.message
    });
  }
});

// VOTE CANDIDATE
router.get('/vote/:candidateID', jwtAuthMiddleware, async (req, res) => {
  const candidateID = req.params.candidateID;
  const userId = req.user.id;

  try {
    const candidate = await Candidate.findById(candidateID);

    if (!candidate) {
      return res.status(404).json({
        message: 'Candidate not found'
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      });
    }

    if (user.role === 'admin') {
      return res.status(403).json({
        message: 'Admin is not allowed to vote'
      });
    }

    if (user.isVoted) {
      return res.status(400).json({
        message: 'You have already voted'
      });
    }

    candidate.votes.push({
      user: userId
    });

    candidate.voteCount += 1;
    await candidate.save();

    user.isVoted = true;
    await user.save();

    res.status(200).json({
      message: 'Vote recorded successfully'
    });
  } catch (err) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: err.message
    });
  }
});

// UPDATE CANDIDATE - ADMIN ONLY
router.put('/:candidateID', jwtAuthMiddleware, async (req, res) => {
  try {
    if (!(await checkAdminRole(req.user.id))) {
      return res.status(403).json({
        message: 'User does not have admin role'
      });
    }

    const response = await Candidate.findByIdAndUpdate(
      req.params.candidateID,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!response) {
      return res.status(404).json({
        error: 'Candidate not found'
      });
    }

    res.status(200).json(response);
  } catch (err) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: err.message
    });
  }
});

// DELETE CANDIDATE - ADMIN ONLY
router.delete('/:candidateID', jwtAuthMiddleware, async (req, res) => {
  try {
    if (!(await checkAdminRole(req.user.id))) {
      return res.status(403).json({
        message: 'User does not have admin role'
      });
    }

    const response = await Candidate.findByIdAndDelete(req.params.candidateID);

    if (!response) {
      return res.status(404).json({
        error: 'Candidate not found'
      });
    }

    res.status(200).json({
      message: 'Candidate deleted successfully',
      response
    });
  } catch (err) {
    res.status(500).json({
      error: 'Internal Server Error',
      message: err.message
    });
  }
});

module.exports = router;