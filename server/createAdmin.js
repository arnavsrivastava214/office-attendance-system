const supabase = require('./config/supabase');

async function createAdminUser() {
  const adminData = {
    email: 'admin@example.com',
    password: 'admin123',
    full_name: 'System Administrator',
    role: 'admin',
    department: 'IT',
    position: 'Administrator',
    phone: '1234567890'
  };

  console.log('Creating admin user...');

  try {
    const { data, error } = await supabase.auth.signUp({
      email: adminData.email,
      password: adminData.password
    });

    if (error) {
      console.error('Error creating auth user:', error.message);
      return;
    }

    if (data.user) {
      console.log('Auth user created successfully!');

      const { error: profileError } = await supabase
        .from('employees')
        .insert([{
          id: data.user.id,
          email: adminData.email,
          full_name: adminData.full_name,
          role: adminData.role,
          phone: adminData.phone,
          department: adminData.department,
          position: adminData.position
        }]);

      if (profileError) {
        console.error('Error creating employee profile:', profileError.message);
        return;
      }

      console.log('Admin user created successfully!');
      console.log('Email:', adminData.email);
      console.log('Password:', adminData.password);
      console.log('');
      console.log('You can now login with these credentials.');
    }
  } catch (error) {
    console.error('Unexpected error:', error);
  }

  process.exit(0);
}

createAdminUser();
