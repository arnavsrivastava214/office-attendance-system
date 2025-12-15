const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      return res.status(401).json({ error: error.message });
    }

    const { data: employee } = await supabase
      .from('employees')
      .select('*')
      .eq('id', data.user.id)
      .maybeSingle();

    res.json({
      user: data.user,
      session: data.session,
      employee
    });
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
});

router.post('/register', async (req, res) => {
  try {
    const { email, password, full_name, role, phone, department, position } = req.body;

    const { data, error } = await supabase.auth.signUp({
      email,
      password
    });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    if (data.user) {
      const { error: profileError } = await supabase
        .from('employees')
        .insert([{
          id: data.user.id,
          email,
          full_name,
          role: role || 'employee',
          phone,
          department,
          position
        }]);

      if (profileError) {
        return res.status(400).json({ error: profileError.message });
      }
    }

    res.status(201).json({
      message: 'Employee registered successfully',
      user: data.user
    });
  } catch (error) {
    res.status(500).json({ error: 'Registration failed' });
  }
});

router.post('/logout', async (req, res) => {
  try {
    const { error } = await supabase.auth.signOut();

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Logout failed' });
  }
});

module.exports = router;
