const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

router.get('/my-records', authenticateToken, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('clock_records')
      .select('*')
      .eq('employee_id', req.user.id)
      .order('clock_in', { ascending: false });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch clock records' });
  }
});

router.get('/active', authenticateToken, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('clock_records')
      .select('*')
      .eq('employee_id', req.user.id)
      .is('clock_out', null)
      .order('clock_in', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch active clock record' });
  }
});

router.post('/clock-in', authenticateToken, async (req, res) => {
  try {
    const { data: activeRecord } = await supabase
      .from('clock_records')
      .select('*')
      .eq('employee_id', req.user.id)
      .is('clock_out', null)
      .maybeSingle();

    if (activeRecord) {
      return res.status(400).json({ error: 'You are already clocked in' });
    }

    const { data, error } = await supabase
      .from('clock_records')
      .insert([{
        employee_id: req.user.id,
        clock_in: new Date().toISOString()
      }])
      .select()
      .maybeSingle();

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to clock in' });
  }
});

router.post('/clock-out', authenticateToken, async (req, res) => {
  try {
    const { data: activeRecord, error: fetchError } = await supabase
      .from('clock_records')
      .select('*')
      .eq('employee_id', req.user.id)
      .is('clock_out', null)
      .order('clock_in', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (fetchError) {
      return res.status(400).json({ error: fetchError.message });
    }

    if (!activeRecord) {
      return res.status(400).json({ error: 'No active clock-in record found' });
    }

    const { data, error } = await supabase
      .from('clock_records')
      .update({ clock_out: new Date().toISOString() })
      .eq('id', activeRecord.id)
      .select()
      .maybeSingle();

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to clock out' });
  }
});

router.get('/all', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('clock_records')
      .select(`
        *,
        employees (
          full_name,
          email,
          department
        )
      `)
      .order('clock_in', { ascending: false });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch all clock records' });
  }
});

router.get('/employee/:employeeId', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('clock_records')
      .select('*')
      .eq('employee_id', req.params.employeeId)
      .order('clock_in', { ascending: false });

    if (error) {
      return res.status(400).json({ error: error.message });
    }

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch employee clock records' });
  }
});

module.exports = router;
