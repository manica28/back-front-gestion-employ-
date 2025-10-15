// Test script pour vérifier la logique de pointage unique par jour
const API_URL = "http://localhost:5000";

async function testAttendanceLogic() {
  try {
    console.log('=== Test de la logique de pointage ===');

    // Étape 1: Connexion
    console.log('\n1. Connexion...');
    const loginResponse = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'admin@example.com',
        password: 'password'
      })
    });

    const loginData = await loginResponse.json();
    if (!loginData.token) {
      console.error('Échec de connexion');
      return;
    }
    console.log(' Connexion réussie');

    // Étape 2: Premier checkIn
    console.log('\n2. Premier checkIn...');
    const checkIn1Response = await fetch(`${API_URL}/api/attendances/checkin`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${loginData.token}`
      },
      body: JSON.stringify({ employeeId: 'test-employee-1' })
    });

    if (checkIn1Response.ok) {
      console.log('✅ Premier checkIn réussi');
    } else {
      const error = await checkIn1Response.text();
      console.log('❌ Premier checkIn échoué:', error);
    }

    // Étape 3: Deuxième checkIn (devrait échouer)
    console.log('\n3. Deuxième checkIn (devrait échouer)...');
    const checkIn2Response = await fetch(`${API_URL}/api/attendances/checkin`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${loginData.token}`
      },
      body: JSON.stringify({ employeeId: 'test-employee-1' })
    });

    if (checkIn2Response.ok) {
      console.log('❌ Deuxième checkIn réussi (ne devrait pas l\'être)');
    } else {
      const error = await checkIn2Response.text();
      console.log('✅ Deuxième checkIn correctement rejeté:', error);
    }

    // Étape 4: checkOut
    console.log('\n4. checkOut...');
    const checkOut1Response = await fetch(`${API_URL}/api/attendances/checkout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${loginData.token}`
      },
      body: JSON.stringify({ employeeId: 'test-employee-1' })
    });

    if (checkOut1Response.ok) {
      console.log('✅ checkOut réussi');
    } else {
      const error = await checkOut1Response.text();
      console.log('❌ checkOut échoué:', error);
    }

    // Étape 5: Deuxième checkOut (devrait échouer)
    console.log('\n5. Deuxième checkOut (devrait échouer)...');
    const checkOut2Response = await fetch(`${API_URL}/api/attendances/checkout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${loginData.token}`
      },
      body: JSON.stringify({ employeeId: 'test-employee-1' })
    });

    if (checkOut2Response.ok) {
      console.log('❌ Deuxième checkOut réussi (ne devrait pas l\'être)');
    } else {
      const error = await checkOut2Response.text();
      console.log('✅ Deuxième checkOut correctement rejeté:', error);
    }

    console.log('\n=== Test terminé ===');

  } catch (error) {
    console.error('Erreur lors du test:', error);
  }
}

testAttendanceLogic();