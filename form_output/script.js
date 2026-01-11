document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registrationForm');
    const fullName = document.getElementById('fullname');
    const email = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const phoneInput = document.getElementById('phone');
    const birthdayInput = document.getElementById('birthday');
    const ageInput = document.getElementById('age');
    const colorInput = document.getElementById('color');
    const resetBtn = form.querySelector('button[type="reset"]'); 
    
        // Feather icons
        if (feather) feather.replace();

        // Password live validation (8 characters)
    const passwordRules = document.createElement('div');
    passwordRules.classList.add('text-sm', 'mt-1', 'text-red-500');
    passwordRules.innerText = '• At least 8 characters';
    passwordRules.style.display = 'none'; 
    passwordInput.parentNode.appendChild(passwordRules);

    passwordInput.addEventListener('input', function() {
        if (passwordInput.value.length === 0) {
            // User hasn't typed yet
            passwordInput.style.borderColor = ''; 
            passwordRules.style.display = 'none';
        } else if (passwordInput.value.length < 8) {
            // Requirement not met
            passwordInput.style.borderColor = 'red';
            passwordRules.style.display = 'block';
        } else {
            // Requirement met
            passwordInput.style.borderColor = 'green';
            passwordRules.style.display = 'none';
        }
    });

    // Age calculation
    birthdayInput.addEventListener('change', function() {
        const birthDate = new Date(birthdayInput.value);
        if (isNaN(birthDate)) {
            ageInput.value = '';
            return;
        }
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        const dayDiff = today.getDate() - birthDate.getDate();
        if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) age--;
        ageInput.value = age >= 0 ? age : '';
    });

    // Favorite color live preview
    colorInput.addEventListener('input', function () {
        const value = colorInput.value.trim();
        if (CSS.supports('background-color', value)) {
            colorInput.style.backgroundColor = value;
            // Determine text color for readability
            const tempDiv = document.createElement('div');
            tempDiv.style.color = value;
            document.body.appendChild(tempDiv);
            const rgb = getComputedStyle(tempDiv).color;
            document.body.removeChild(tempDiv);
            const rgbMatch = rgb.match(/\d+/g);
            if (rgbMatch) {
                const r = parseInt(rgbMatch[0]);
                const g = parseInt(rgbMatch[1]);
                const b = parseInt(rgbMatch[2]);
                const luminance = (0.299*r + 0.587*g + 0.114*b)/255;
                colorInput.style.color = luminance > 0.5 ? '#000' : '#fff';
            }
        } else {
            colorInput.style.backgroundColor = '';
            colorInput.style.color = '';
        }
    });

    // Phone input formatting (only digits, max 11)
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 11) value = value.slice(0,11);
        e.target.value = value;
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Full Name validation
        if (!fullName.value.trim()) {
            Swal.fire({
                icon: 'error',
                title: 'Oops...',
                text: 'Please enter your full name',
                confirmButtonColor: '#e3342f'
            }).then(() => fullName.focus());
            return;
        }

        // Email validation
        if (!email.value.trim()) {
            Swal.fire({
                icon: 'error',
                title: 'Oops...',
                text: 'Please enter your email',
                confirmButtonColor: '#e3342f'
            }).then(() => email.focus());
            return;
        }

        // Birthday validation
        if (!birthdayInput.value) {
            Swal.fire({
                icon: 'error',
                title: 'Oops...',
                text: 'Please select your birthday',
                confirmButtonColor: '#e3342f'
            }).then(() => birthdayInput.focus());
            return;
        }

        // Gender validation
        const genderSelected = document.querySelector('input[name="gender"]:checked');
        if (!genderSelected) {
            Swal.fire({
                icon: 'error',
                title: 'Oops...',
                text: 'Please select your gender',
                confirmButtonColor: '#e3342f'
            });
            return;
        }

        // Password validation
        if (passwordInput.value.length < 8) {
            Swal.fire({
                icon: 'error',
                title: 'Oops...',
                text: 'Password must be at least 8 characters long!',
                confirmButtonColor: '#e3342f'
            }).then(() => passwordInput.focus());
            return;
        }

        // Phone number validation
        const phoneValue = phoneInput.value.replace(/\D/g, '');
        if (phoneValue.length !== 11 || !phoneValue.startsWith('09')) {
            Swal.fire({
                icon: 'error',
                title: 'Invalid Phone Number',
                text: 'Phone number must start with "09" and be 11 digits',
                confirmButtonColor: '#e3342f'
            }).then(() => phoneInput.focus());
            return;
        }

        // Success alert
        Swal.fire({
            icon: 'success',
            title: 'Success!',
            text: 'Form submitted successfully!',
            confirmButtonColor: '#38a169'
        }).then(() => {
            form.reset();
            ageInput.value = '';
        });
    });

    // Reset button confirmation
    resetBtn.addEventListener('click', function(e) {
        e.preventDefault(); // prevent immediate reset
        Swal.fire({
            title: 'Are you sure?',
            text: "Do you want to reset the form?",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#e3342f',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Yes, reset it!',
            cancelButtonText: 'Cancel'
        }).then((result) => {
            if (result.isConfirmed) {
                form.reset();
                ageInput.value = '';
                Swal.fire({
                    icon: 'success',
                    title: 'Reset!',
                    text: 'Form has been reset.',
                    confirmButtonColor: '#38a169'
                });
            }
        });
    });

});
