function Profile(){
    return (
        <>
            <div class="profile-card">
    <div class="profile-image-wrapper">
      <img
        src="/src/assets/profile.jpg"
        alt="Ishan Kc"
        class="profile-image"
      />
      <div class="image-overlay"></div>
    </div>
    <div class="profile-info">
      <h1 class="profile-name">Ishan Kc</h1>
      <p class="profile-role">Frontend Developer</p>
      <a href="https://ishankc.vercel.app/" class="profile-website">ishankc.vercel.app</a>
    </div>
  </div>
        </>
    )
}

export default Profile