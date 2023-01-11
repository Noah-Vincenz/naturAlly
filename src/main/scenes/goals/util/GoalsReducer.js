export const goalsReducer = (prevState, action) => {
    switch (action.type) {
        case 'LOAD_RECOMMENDATIONS':
            return {
                ...prevState,
                srriRecommendations: action.srriRecommendations,
                safeRecommendations: action.safeRecommendations,
                pensionRecommendations: action.pensionRecommendations,
                propertyRecommendations: action.propertyRecommendations,
                additionalGoals: action.additionalGoals,
                isLoading: false,
                isRefreshing: false
            };
        case 'UNLOAD_RECOMMENDATIONS': // for demo purposes
            return {
                ...prevState,
                srriRecommendations: null,
                pensionRecommendations: null,
                safeRecommendations: null,
                propertyRecommendations: null,
                additionalGoals: null,
                isLoading: false,
                isRefreshing: false
            };
        case 'REFRESH':
            return {
                ...prevState,
                isRefreshing: true
            };
    }
};

export const initialState = {
    srriRecommendations: [],
    additionalGoals: [],
    safeRecommendations: [],
    propertyRecommendations: [],
    pensionRecommendations: [],
    isLoading: true,
    isRefreshing: false,
};