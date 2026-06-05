exports.generateResponse = async (req, res, next) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ message: 'Prompt is required' });
    }

    // Placeholder AI response for the assignment.
    const aiResponse = `AI response for prompt: ${prompt}`;

    res.json({
      prompt,
      response: aiResponse,
      user: {
        id: req.user.id,
        role: req.user.role,
      },
    });
  } catch (error) {
    next(error);
  }
};
