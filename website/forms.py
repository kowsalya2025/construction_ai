# forms.py
from django import forms

LOCATION_CHOICES = [
    ('Chennai',    'Chennai'),
    ('Coimbatore', 'Coimbatore'),
    ('Madurai',    'Madurai'),
    ('Salem',      'Salem'),
    ('Trichy',     'Trichy'),
    ('Bangalore',  'Bangalore'),
    ('Hyderabad',  'Hyderabad'),
    ('Mumbai',     'Mumbai'),
    ('Delhi',      'Delhi'),
]

PROJECT_TYPE_CHOICES = [
    ('',              'Select type'),
    ('residential',   'Residential'),
    ('commercial',    'Commercial'),
    ('industrial',    'Industrial'),
    ('infrastructure','Infrastructure'),
    ('renovation',    'Renovation'),
]

class ContactForm(forms.Form):
    name         = forms.CharField(max_length=100, widget=forms.TextInput(attrs={'placeholder': 'Name'}))
    email        = forms.EmailField(widget=forms.EmailInput(attrs={'placeholder': 'Enter Email Address'}))
    phone        = forms.CharField(max_length=15, required=False, widget=forms.TextInput(attrs={'placeholder': 'Phone Number'}))
    project_type = forms.ChoiceField(choices=PROJECT_TYPE_CHOICES, required=False)
    location     = forms.ChoiceField(choices=LOCATION_CHOICES)
    message      = forms.CharField(widget=forms.Textarea(attrs={'placeholder': 'Write your message here...', 'rows': 4}))