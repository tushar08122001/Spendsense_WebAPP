import axios from "axios";

// Dynamically determine the API base URL based on the current hostname
const getAPIBaseURL = () => {
  // Get the current hostname/IP from window.location
  const hostname = window.location.hostname;
  const protocol = window.location.protocol;
  
  // Use the same hostname/IP but with port 8000 for the API
  // This works whether accessing via localhost, IP, or domain
  return `${protocol}//${hostname}:8000/api/v1`;
};

const API_BASE_URL = getAPIBaseURL();

console.log("API Base URL:", API_BASE_URL); // Debug log

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000, // 10 second timeout
});

// Add response interceptor for debugging
apiClient.interceptors.response.use(
  response => response,
  error => {
    console.error("API Error Details:", {
      message: error.message,
      code: error.code,
      url: error.config?.url,
      baseURL: error.config?.baseURL,
      status: error.response?.status,
      data: error.response?.data
    });
    throw error;
  }
);

// Expense API calls
export const createExpense = async (expenseData) => {
  try {
    const response = await apiClient.post("/expense", expenseData);
    return response.data;
  } catch (error) {
    const errorMsg = error.response?.data?.detail || error.message || "Failed to create expense";
    console.error("Error creating expense:", errorMsg);
    throw error;
  }
};

export const getExpenses = async () => {
  try {
    const response = await apiClient.get("/expenses");
    return response.data;
  } catch (error) {
    const errorMsg = error.response?.data?.detail || error.message || "Failed to fetch expenses";
    console.error("Error fetching expenses:", errorMsg);
    throw error;
  }
};

export const getCurrentMonthExpenses = async () => {
  try {
    const response = await apiClient.get("/expenses/month");
    return response.data;
  } catch (error) {
    const errorMsg = error.response?.data?.detail || error.message || "Failed to fetch current month expenses";
    console.error("Error fetching current month expenses:", errorMsg);
    throw error;
  }
};

// Dashboard API calls
export const getDashboardSummary = async () => {
  try {
    const response = await apiClient.get("/dashboard/summary");
    return response.data;
  } catch (error) {
    const errorMsg = error.response?.data?.detail || error.message || "Failed to fetch dashboard summary";
    console.error("Error fetching dashboard summary:", errorMsg);
    throw error;
  }
};

export default apiClient;

