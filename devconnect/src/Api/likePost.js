import BASE_URL from "./config.js";

export const likePost = async (postId, accessToken) => {
    try {
        const response = await fetch(`${BASE_URL}/post/${postId}/like`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Error occured during action")
        }

        console.log(data.likeData);
        return data;
    } catch (err) {
        console.error("Unable to take any action", err);
        throw err;
    }
}