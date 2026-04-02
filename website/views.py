from django.shortcuts import render


def home_view(request):
    return render(request, 'website/home.html')


def services(request):
    return render(request, 'website/services.html')

def projects(request):
    return render(request, 'website/projects.html')

def about(request):
    return render(request, 'website/about.html')

def contact(request):
    return render(request, 'website/contact.html')


# views.py
from django.shortcuts import render, redirect
from django.contrib import messages
from django.core.mail import send_mail
from django.conf import settings
from .forms import ContactForm


def contact(request):
    """Single view — handles both GET (show form) and POST (submit)."""
    if request.method == 'POST':
        form = ContactForm(request.POST)

        if form.is_valid():
            data = form.cleaned_data

            subject = f"[BluePeak] New enquiry from {data['name']}"
            body = (
                f"Name:         {data['name']}\n"
                f"Email:        {data['email']}\n"
                f"Phone:        +91-{data.get('phone', '')}\n"
                f"Project Type: {data.get('project_type', 'N/A')}\n"
                f"Location:     {data['location']}\n\n"
                f"Message:\n{data['message']}"
            )

            try:
                send_mail(
                    subject,
                    body,
                    settings.DEFAULT_FROM_EMAIL,
                    [settings.CONTACT_RECEIVER_EMAIL],
                    fail_silently=False,
                )
            except Exception:
                pass  # log in production

            messages.success(request, "✅ Thank you! Your message has been sent. We'll get back to you shortly.")
            return redirect('contact')  # PRG pattern — prevents double-submit on refresh

        # Invalid — re-render with validation errors
        return render(request, 'contact.html', {'form': form})

    # GET — show blank form
    form = ContactForm()
    return render(request, 'website/contact.html', {'form': form})