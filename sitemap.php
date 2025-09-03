<?php
header('Content-Type: application/xml; charset=utf-8');
header('Cache-Control: public, max-age=86400');
readfile('sitemap.xml');
?>