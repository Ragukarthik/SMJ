const API_BASE_URL = 'http://smjuthangarai.in/RestApi/restApiPHP.php';

export class ApiService {
  static async loginVerification(mobileNumber: string, password: string) {
    try {
      const url = `${API_BASE_URL}?option=LoginVerifyCustomer&mobileNumber=${mobileNumber}&password=${password}`;
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Login API error:', error);
      throw error;
    }
  }

  static async getCurrentRates() {
    // This would be implemented when rate API is available
    return {
      goldRate: "10,220.00",
      silverRate: "143.00",
      lastUpdated: new Date().toISOString(),
    };
  }
}