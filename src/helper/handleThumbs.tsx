const apiUrl = import.meta.env.VITE_API_URL;

const isGuid = (id: string) => {
    const guidRegex = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;
    return guidRegex.test(id);
};

const handleThumbs = async (
    postId: string,
    userEmail: string,
    token: string,
    upOrDown: boolean,
    sendTo: string
) => {
    if (!isGuid(postId)) {
        alert("Invalid post ID format");
        return;
    }

    const userData: VoteInterface = {
        postId,
        userEmail,
        upOrDown,
    };

    console.log("Post ID:", postId);
    console.log("User Data:", userData);
    console.log("Send to:", sendTo);

    try {
        const response = await fetch(`${apiUrl}/api/${sendTo}/vote`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify(userData),
        });

        if (response.ok) {
            alert('Voting successful');
        } else {
            const contentType = response.headers.get('content-type');
            if (contentType && contentType.includes('application/json')) {
                const errorData = await response.json();
                alert(`Failed: ${errorData.message || 'Unknown error'}`);
            } else {
                const errorText = await response.text();
                alert(`Failed: ${errorText || 'Unknown error'}`);
            }
        }
    } catch (error) {
        console.error('Error in fetch request:', error);
        alert('An error occurred while submitting your vote.');
    }
};

export default handleThumbs;